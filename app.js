"use strict";
console.log("hello")

document.addEventListener('DOMContentLoaded', () => {
    const list = document.getElementById('destination-list');
    const items = list.getElementsByTagName('li');
    
    
    console.log(`Deirdre has explored ${items.length} amazing locations!`);

    
    Array.from(items).forEach(item => {
        item.addEventListener('click', () => {
            alert(`Ready to head back to ${item.textContent}?`);
        });
    });
});