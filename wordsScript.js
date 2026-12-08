const unpackWordsBtn = document.getElementById('unpackWordsBtnId');
const wordsInputLine = document.getElementById('wordsInputLineId');

const upBar = document.getElementById('upBarId');
const leftBar = document.getElementById('leftBarId');
const wordsOutput = document.getElementById('wordsOutputId');

let allInputLine = '';
let allInputArr = [];

let bigWords = [];
let smallWords = [];
let numberWords = [];

unpackWordsBtn.addEventListener('click', () => {
    allInputLine = wordsInputLine.value;

    //console.log(allInputLine);

    allInputArr = allInputLine.split('-').filter(word => word !== '');

    wordsInputLine.value = '';

    console.log(allInputArr);

    allInputArr.forEach(element => {
        if (!isNaN(element)) {
            numberWords.push(element);
        } else {
            if (element[0] === element[0].toUpperCase()) {
                bigWords.push(element);
            }
            if (element[0] === element[0].toLowerCase()) {
                smallWords.push(element);
            }
        }
    });

    //console.log(numberWords);
    //console.log(bigWords);
    //console.log(smallWords);

    smallWords.sort((a, b) => a.localeCompare(b, 'ru'));
    bigWords.sort((a, b) => a.localeCompare(b, 'ru'));
    numberWords.sort((a, b) => a - b);

    assocArr = {};
    smallWords.forEach((word, i) => assocArr[`a${i + 1}`] = word);
    bigWords.forEach((word, i) => assocArr[`b${i + 1}`] = word);
    numberWords.forEach((num, i) => assocArr[`n${i + 1}`] = num);

    console.log(assocArr);

    upBar.innerHTML = '';
    leftBar.innerHTML = '';
    wordsOutput.innerHTML = '';

    
    Object.entries(assocArr).forEach(([key, word], index) => {
        const chip = document.createElement('div');
        chip.className = 'word-chip';
        chip.textContent = `${key} ${word}`;
        chip.draggable = true;

        
        const initColor = `hsl(${Math.floor(Math.random() * 360)}, 75%, 70%)`;
        chip.style.backgroundColor = initColor;
        chip.dataset.initColor = initColor;
        chip.dataset.order = index;
        chip.dataset.word = word;

        
        chip.addEventListener('dragstart', (e) => {
            draggedItem = chip;
            const rect = chip.getBoundingClientRect();
            shiftX = e.clientX - rect.left;
            shiftY = e.clientY - rect.top;
        });

        
        chip.addEventListener('click', () => {
            if (chip.parentElement === leftBar) {
                const span = document.createElement('span');
                span.textContent = chip.dataset.word + ' ';
                span.style.color = chip.style.backgroundColor;
                span.style.fontWeight = 'bold';
                wordsOutput.appendChild(span);
            }
        });

        upBar.appendChild(chip);
    });
    let draggedItem = null;
    let shiftX = 0;
    let shiftY = 0;

    
    leftBar.addEventListener('dragover', (e) => e.preventDefault());
    upBar.addEventListener('dragover', (e) => e.preventDefault());

    
    leftBar.addEventListener('drop', (e) => {
        e.preventDefault();
        if (!draggedItem) return;

        const wasInUpBar = draggedItem.parentElement === upBar;
        const barRect = leftBar.getBoundingClientRect();

        
        draggedItem.style.position = 'absolute';
        draggedItem.style.left = (e.clientX - barRect.left - shiftX) + 'px';
        draggedItem.style.top = (e.clientY - barRect.top - shiftY) + 'px';

        
        if (wasInUpBar) {
            draggedItem.style.backgroundColor = `hsl(${Math.floor(Math.random() * 360)}, 75%, 70%)`;
            leftBar.appendChild(draggedItem);
        }
        draggedItem = null;
    });

    
    upBar.addEventListener('drop', (e) => {
        e.preventDefault();
        if (!draggedItem || draggedItem.parentElement === upBar) return;

        
        draggedItem.style.position = 'static';
        draggedItem.style.backgroundColor = draggedItem.dataset.initColor;

        
        const currentOrder = Number(draggedItem.dataset.order);
        const nextChip = Array.from(upBar.children).find(el => Number(el.dataset.order) > currentOrder);

        if (nextChip) {
            upBar.insertBefore(draggedItem, nextChip);
        } else {
            upBar.appendChild(draggedItem);
        }
        draggedItem = null;
    });

});