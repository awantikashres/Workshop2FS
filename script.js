const menuButton = document.getElementById('menu-btn');
const navLinks = document.querySelector('.nav-links');

function toggleMenu(){
	//Toggle visibility
	navLinks.classList.toggle('open');
	//Update button text/icon
	const isExpanded = navLinks.classList.contains('open');
	menuButton.setAttribute('aria-expanded', isExpanded);
	menuButton.innerHTML = isExpanded ? 'X' : '☰';
}

//Event handler
menuButton.addEventListener('click', toggleMenu);

//Close menu when alink inside is clicked(Mobile UX)
navLinks.querySelectorAll('a').forEach(link=>{
	link.addEventListener('click', ()=> {
		if (navLinks.classList.contains('open')){
			toggleMenu();
		}
	});
});

//Contact form handle
const contactForm = document.getElementById('contactForm'); //from the id
const messageDiv = document.getElementById('from-message'); //feedback

if(contactForm && messageDiv){
	contactForm.addEventListener('submit', function(event){
		//Stop the browser from submitting the form and refreshing page
		event.preventDefault();
		const nameInput = document.getElementById('name').value;
		const emailInput = document.getElementById('email').value;

		if(nameInput === '' || emailInput ==='') {
			messageDiv.textContent = "Please fill out the required fields.";
			messageDiv.style.color = 'red';
		} else {
			//Successfull submission
			messageDiv.textContent = "Thank you for your message! I will be in touch shortly.";
			messageDiv.style.color='lightgreen';
			contactForm.reset(); //Clear the form fields
		}
	});
}