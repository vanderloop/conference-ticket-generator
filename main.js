// * Sections to be displayed toggled
const ticketApplicationContainer = document.querySelector('.ticket-application');
const displayTicket = document.querySelector('.ticket-container');

// * Ticket Application Form and Inputs
const selectImage = document.querySelector('.upload');
const avatarInput = document.querySelector('#avatar');
const nameInput = document.querySelector('#fullname');
const emailInput = document.querySelector('#email');
const githubInput = document.querySelector('#github-uname');

// * File Upload Container
const fileUploadContainer = document.querySelector('.file-upload');

const uploadInstructionsSubtext = document.querySelector('.upload-instructions-subtext');

const avatarErrorMessage = document.querySelector('.avatar-error-message');
const nameErrorMessage = document.querySelector('.name-error-message');
const emailErrorMessage = document.querySelector('.email-error-message');
const githubErrorMessage = document.querySelector('.github-error-message');

const generateTicket = document.getElementById('generate-ticket');

const uploadInstructions = document.querySelector('.upload-instructions');
const uploadControl = document.querySelector('.upload-controls');
const removeImage = document.querySelector('.remove-button');
const changeImage = document.querySelector('.change-button');

const ticketContainer = document.querySelector('.ticket-container');

selectImage.addEventListener('click', function(){
    avatarInput.click();
});

let userSelectedImage;


//! Image Element Creator Event Listener
avatarInput.addEventListener('change', function() {
    userSelectedImage = this.files[0];
    const reader = new FileReader();
    const fileSize = userSelectedImage.size;
    const fileSizeInMB = fileSize / (1024 * 1024);

    avatarErrorMessage.innerHTML = '';
    avatarInput.value = '';
    
    const fileExtension = userSelectedImage.name.split('.').pop().toLowerCase();

    if (fileExtension !== 'jpg' && fileExtension !== 'png') {

        uploadInstructionsSubtext.style.display = 'none';

        const infoCircle = createInfoCircle();
        avatarErrorMessage.appendChild(infoCircle);

        if (fileSizeInMB > 0.5) {
            const errorMessage = createErrorMessage('Please upload a .JPG or .PNG file under 500KB.');
            avatarErrorMessage.appendChild(errorMessage);

            avatarErrorAnimation();
            return;
        } 
        else {
            const errorMessage = createErrorMessage('Please upload a .JPG or .PNG file.');
            avatarErrorMessage.appendChild(errorMessage);

            avatarErrorAnimation();
            return;
        }
    }

    if (fileSizeInMB > 0.5) {
        uploadInstructionsSubtext.style.display = 'none';

        const infoCircle = createInfoCircle();
        avatarErrorMessage.appendChild(infoCircle);

        const errorMessage = createErrorMessage('File too large. Please upload a photo under 500KB.');
        avatarErrorMessage.appendChild(errorMessage);

        avatarErrorAnimation();

        return;
    }
    else {
        avatarErrorMessage.innerHTML = '';
        uploadInstructionsSubtext.style.display = 'block';
    }

    reader.onload = () => {
        const imgUrl = reader.result;
        selectImage.innerHTML = '';
        const img = document.createElement('img');
        img.src = imgUrl;
        selectImage.appendChild(img);
        img.classList.add('uploaded-image');
        uploadInstructions.style.display = 'none';
        uploadControl.style.display = 'flex';
        avatarInput.disabled = true;
        selectImage.classList.add('uploaded');
    };

    reader.readAsDataURL(userSelectedImage);
});


//! Remove Uploaded Image Event Listener 
removeImage.addEventListener('click', function() {
    avatarInput.disabled = false;
    selectImage.innerHTML = '';
    avatarInput.value = '';
    avatarErrorMessage.innerHTML = '';
    selectImage.classList.remove('uploaded');
    uploadInstructions.style.display = 'block';
    uploadControl.style.display = 'none';
    uploadInstructionsSubtext.style.display = 'block';
});


//! Change Uploaded Image Event Listener 
changeImage.addEventListener('click', function() {
    avatarInput.disabled = false;
    avatarInput.value = '';
    avatarInput.click();
});


//! Drag and Drop Image Upload Event Listeners
selectImage.addEventListener('dragover', function(e) {
    e.preventDefault();
    selectImage.style.border = '1px dashed #8784a4';
});
selectImage.addEventListener('dragleave', function() {
    selectImage.style.border = '1px solid #8784a480';
});
selectImage.addEventListener('drop', function(e) {
    e.preventDefault();
    const files = e.dataTransfer.files;
    avatarInput.files = files;
    avatarInput.dispatchEvent(new Event('change'));
    selectImage.style.border = '1px solid #8784a480';
});


//! Generate Ticket Button Event Listener
generateTicket.addEventListener('click', function(e) {
    e.preventDefault();
    const isAvatarValid = validateAvatar();
    const isFullNameValid = validateFullName();
    const isEmailValid = validateEmail();
    const isGithubUsernameValid = validateGithubUsername();

    if (isAvatarValid && isFullNameValid && isEmailValid && isGithubUsernameValid) {
        displayTicket.classList.remove('hide');
        ticketApplicationContainer.classList.add('hide');
    }
    else {
        return;
    }

    const avatarImage = userSelectedImage;
    const userAvatar = URL.createObjectURL(avatarImage);
    const fullName = nameInput.value;
    const email = emailInput.value;
    const githubUsername = githubInput.value;

    //* Generate a random ticket ID number and pad it to 5 digits
    const ticketID = Math.floor(Math.random() * 10000);

    //* Create the ticket HTML
    const ticketHTML = `
        <header class="user-ticket-ready">
                <img src="./assets/images/logo-full.svg" class="company-logo" alt="Coding Conf logo" />
                <h1 class="congrats-text">
                    Congrats, <span class="ticket-owner-name">${fullName}</span> 
                    Your ticket is ready
                </h1>
                <p class="confirmation-text">
                    We've emailed your ticket details to 
                    <span class="ticket-owner-email">${email}</span>
                    and will send updates in the run up to the event.
                </p>
            </header>

            <!-- * Ticket -->
            <div class="ticket">
                <!-- * Main Ticket Area -->
                <div class="main-area">
                    <!-- * Company Event Logo and Name -->
                    <div class="ticket-logo-container">
                        <img src="./assets/images/logo-mark.svg" alt="ticket-logo" class="ticket-logo">
                        <h2 class="ticket-company-name">Coding Conf</h2>
                    </div>
                    <!-- * Event Details: Date and Location -->
                    <div class="event-details">
                        <p class="date-and-location">
                            July 24, 2025 / Austin, TX
                        </p>
                    </div>

                    <!-- * User Ticket Details -->
                    <div class="ticket-user-details">
                        <div class="user-avatar">
                            <img src="${userAvatar}" class="user-avatar-img" alt="user avatar" />
                        </div>

                        <div class="user-ticket-info">
                            <h3 class="user-fullname">${fullName}</h3>
                            
                            <div class="user-github">
                                <img src="assets/images/icon-github.svg" class="github-icon" alt="github icon" />
                                <span class="user-github-username">@${githubUsername}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- * Minor/Smaller Ticket Area -->
                <div class="minor-area">
                    <div class="ticket-id">
                        <span class="ticket-id-number">
                            #${ticketID.toString().padStart(5, '0')}
                        </span>
                    </div>
                </div>
    </div>
            </div>
    `;

    ticketContainer.innerHTML = ticketHTML;

    selectImage.innerHTML = '';
    avatarInput.value = '';
    nameInput.value = '';
    emailInput.value = '';
    githubInput.value = '';

});


//! Functions

//! Create the info-circle SVG element
function createInfoCircle(){
    const svgNamespace = 'http://www.w3.org/2000/svg';
    const infoCircle = document.createElementNS(svgNamespace, 'svg');
    infoCircle.setAttribute('width', '16');
    infoCircle.setAttribute('height', '16');
    infoCircle.setAttribute('fill', 'none');
    infoCircle.setAttribute('viewBox', '0 0 16 16');

    const path1 = document.createElementNS(svgNamespace, 'path');
    path1.setAttribute('stroke', '#e16151');
    path1.setAttribute('stroke-linecap', 'round');
    path1.setAttribute('stroke-linejoin', 'round');
    path1.setAttribute('d', 'M2 8a6 6 0 1 0 12 0A6 6 0 0 0 2 8Z');

    const path2 = document.createElementNS(svgNamespace, 'path');
    path2.setAttribute('fill', '#e16151');
    path2.setAttribute('d', 'M8.004 10.462V7.596ZM8 5.57v-.042Z');

    const path3 = document.createElementNS(svgNamespace, 'path');
    path3.setAttribute('stroke', '#e16151');
    path3.setAttribute('stroke-linecap', 'round');
    path3.setAttribute('stroke-linejoin', 'round');
    path3.setAttribute('d', 'M8.004 10.462V7.596M8 5.569v-.042');

    infoCircle.appendChild(path1);
    infoCircle.appendChild(path2);
    infoCircle.appendChild(path3);

    infoCircle.classList.add('error-info-circle');

    return infoCircle;
}

function createErrorMessage(error) {
    const message = document.createElement('span');
    message.classList.add('message');
    message.innerText= error;

    return message;
}


// ! Avatar Input Function
function validateAvatar() {
    const avatar = avatarInput.files[0];
    const avatarFileSize = avatar?.size;
    const avatarFileSizeInMB = avatarFileSize / (1024 * 1024);
    const fileExtension = avatar?.name.split('.').pop().toLowerCase();

    avatarErrorMessage.innerHTML = '';

    if (selectImage.querySelector('img')) {
        return true;
    }
    if (!avatar) {
        uploadInstructionsSubtext.style.display = 'none';
        if (!avatarErrorMessage.querySelector('.error-info-circle')) { 
            const infoCircle = createInfoCircle();
            avatarErrorMessage.appendChild(infoCircle);
    
            const errorMessage = createErrorMessage('Please upload a photo.');
            avatarErrorMessage.appendChild(errorMessage);
        }
        avatarErrorAnimation();
    }
    else if (fileExtension !== 'jpg' && fileExtension !== 'png') {
        uploadInstructionsSubtext.style.display = 'none';
        const infoCircle = createInfoCircle();
        avatarErrorMessage.appendChild(infoCircle);
        if (avatarFileSizeInMB > 0.5) {
            const errorMessage = createErrorMessage('Please upload a .JPG or .PNG file under 500KB.');
            avatarErrorMessage.appendChild(errorMessage);
        } 
        else {
            const errorMessage = createErrorMessage('Please upload a .JPG or .PNG file.');
            avatarErrorMessage.appendChild(errorMessage);
        }
    } 
    else if (avatarFileSizeInMB > 0.5) {
        uploadInstructionsSubtext.style.display = 'none';
        const infoCircle = createInfoCircle();
        avatarErrorMessage.appendChild(infoCircle);

        const errorMessage = createErrorMessage('File too large. Please upload a photo under 500KB.');
        avatarErrorMessage.appendChild(errorMessage);
    }
}


//! Name Input Function
function validateFullName() {
    const fullName = nameInput.value;
    const fullNameRegex = /^[a-zA-Z]+ [a-zA-Z]+$/;

    if (fullName === '' || !fullNameRegex.test(fullName)) {
        if (!nameErrorMessage.querySelector('.error-info-circle')) { 
            const infoCircle = createInfoCircle();
            nameErrorMessage.appendChild(infoCircle);
    
            const errorMessage = createErrorMessage('Please enter your full name');
            nameErrorMessage.appendChild(errorMessage);

            nameInput.style.border = '1px solid var(--button-background-color-hover)';
        }
        fullnameErrorAnimation();
        return false;
    }
    else {
        nameErrorMessage.innerHTML = '';
        nameInput.style.border = '1px solid var(--form-background-color)';
        return true;
    }
}


//! Email Input Function
function validateEmail() {
    const email = emailInput.value;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (email === '' || !emailRegex.test(email)) {
        if (!emailErrorMessage.querySelector('.error-info-circle')) {
            const infoCircle = createInfoCircle();
            emailErrorMessage.appendChild(infoCircle);
    
            const errorMessage = createErrorMessage('Please enter a valid email address');
            emailErrorMessage.appendChild(errorMessage);

            emailInput.style.border = '1px solid var(--button-background-color-hover)';
        }
        emailErrorAnimation();
        return false;
    }
    else {
        emailErrorMessage.innerHTML = '';
        emailInput.style.border = '1px solid var(--form-background-color)';
        return true;
    }
}

function validateGithubUsername() {
    const githubUsername = githubInput.value;

    if (githubUsername === '') {
        if (!githubErrorMessage.querySelector('.error-info-circle')) {
            const infoCircle = createInfoCircle();
            githubErrorMessage.appendChild(infoCircle);
    
            const errorMessage = createErrorMessage('Please enter your GitHub username');
            githubErrorMessage.appendChild(errorMessage);

            githubInput.style.border = '1px solid var(--button-background-color-hover)';
        }

        githubErrorAnimation();
        return false;
    }
    else {
        githubErrorMessage.innerHTML = '';
        githubInput.style.border = '1px solid var(--form-background-color)';
        return true;
    }
}

//! Avatar Input Error Animation
const avatarErrorAnimation = () => {
    fileUploadContainer.classList.add('error-vibrate');
    setTimeout(() => {
        fileUploadContainer.classList.remove('error-vibrate');
    }, 2000);
}


//! Name Input Error Animation
const fullnameErrorAnimation = () => {
    nameInput.classList.add('error-vibrate');
    setTimeout(() => {
        nameInput.classList.remove('error-vibrate');
    }, 2000);
}


//! Email Input Error Animation
const emailErrorAnimation = () => {
    emailInput.classList.add('error-vibrate');
    setTimeout(() => {
        emailInput.classList.remove('error-vibrate');
    }, 2000);
}


//! Github Input Error Animation
const githubErrorAnimation = () => {
    githubInput.classList.add('error-vibrate');
    setTimeout(() => {
        githubInput.classList.remove('error-vibrate');
    }, 2000);
}