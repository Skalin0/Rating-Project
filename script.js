let selectedRating =null;
const ratings = document.querySelectorAll('.rating');
const submitBtn = document.getElementById('submit');
const container1 = document.querySelector('.container');
const container2 = document.querySelector('#elements');
const container3 = document.querySelector('.container2');
const result = document.querySelector('.result p');
ratings.forEach(button => {
    button.addEventListener('click', () => {
    if(button.classList.contains('rating')){
        ratings.forEach(rating => rating.classList.remove('selected'));
        button.classList.add('selected');
        selectedRating = button.id;
    }
})});

submitBtn.addEventListener("click", event => {
    if(selectedRating){
        container1.style.display = 'none';
container2.style.display = 'flex';
setTimeout(() => {
    container2.style.opacity = '1';
}, 10);
container3.style.display = 'flex';
        result.textContent = `You selected ${selectedRating} out of 5`;
    }
});