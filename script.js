let gifts = JSON.parse(localStorage.getItem('gifts')) || [];

const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

const giftNameInput = document.getElementById('giftName');
const ageRangeCheckboxes = document.querySelectorAll('input[name="ageRange"]');
const addGiftBtn = document.getElementById('addGiftBtn');
const giftsList = document.getElementById('giftsList');
const giftCount = document.getElementById('giftCount');

const ageRangeSelect = document.getElementById('ageRange');
const childGenderRadios = document.querySelectorAll('input[name="childGender"]');
const raffleBtn = document.getElementById('raffleBtn');
const resultContainer = document.getElementById('resultContainer');
const errorContainer = document.getElementById('errorContainer');
const resultGiftElement = document.getElementById('resultGift');
const resultInfoElement = document.getElementById('resultInfo');
const errorMessageElement = document.getElementById('errorMessage');
const newRaffleBtn = document.getElementById('newRaffleBtn');
const closeErrorBtn = document.getElementById('closeErrorBtn');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.dataset.tab;
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(tabName).classList.add('active');
    });
});

addGiftBtn.addEventListener('click', addNewGift);
raffleBtn.addEventListener('click', performRaffle);
newRaffleBtn.addEventListener('click', resetRaffleForm);
closeErrorBtn.addEventListener('click', hideError);

function addNewGift() {
    const name = giftNameInput.value.trim();
    const selectedAgeRanges = Array.from(ageRangeCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);

    const genderInput = document.querySelector('input[name="gender"]:checked');
    const selectedGender = genderInput ? genderInput.value : 'unissex';

    if (!name) {
        alert('Informe o nome do presente.');
        return;
    }

    if (selectedAgeRanges.length === 0) {
        alert('Selecione ao menos uma faixa etária.');
        return;
    }

    gifts.push({
        id: Date.now(),
        name,
        ageRanges: selectedAgeRanges,
        gender: selectedGender
    });

    localStorage.setItem('gifts', JSON.stringify(gifts));
    clearGiftForm();
    renderGiftsList();
    showSuccessMessage('Presente cadastrado com sucesso!');
}

function removeGift(id) {
    if (!confirm('Deseja remover este presente?')) return;
    gifts = gifts.filter(g => g.id !== id);
    localStorage.setItem('gifts', JSON.stringify(gifts));
    renderGiftsList();
}

function clearGiftForm() {
    giftNameInput.value = '';
    ageRangeCheckboxes.forEach(cb => cb.checked = false);
}

function renderGiftsList() {
    giftCount.textContent = gifts.length;

    if (!gifts.length) {
        giftsList.innerHTML = '<p class="empty-message">Nenhum presente cadastrado.</p>';
        return;
    }

    giftsList.innerHTML = gifts.map(g => `
        <div class="gift-card">
            <div class="gift-name">${escapeHtml(g.name)}</div>
            <div class="gift-info"><strong>Idade:</strong> ${g.ageRanges.join(', ')}</div>
            <div class="gift-info"><strong>Sexo:</strong> ${capitalize(g.gender)}</div>
            <button class="btn-delete" onclick="removeGift(${g.id})">Remover</button>
        </div>
    `).join('');
}

function performRaffle() {
    const age = ageRangeSelect.value;
    const gender = getSelectedChildGender();

    if (!age || !gender) {
        showError('Selecione a faixa etária e o sexo da criança.');
        return;
    }

    if (!gifts.length) {
        showError('Nenhum presente cadastrado.');
        return;
    }

    const options = gifts.filter(g =>
        g.ageRanges.includes(age) &&
        (g.gender === 'unissex' || g.gender === gender)
    );

    if (!options.length) {
        showError('Nenhum presente compatível encontrado.');
        return;
    }

    const gift = options[Math.floor(Math.random() * options.length)];

    errorContainer.classList.add('hidden');
    resultGiftElement.textContent = gift.name;
    resultInfoElement.textContent = `Idade: ${age} | Sexo: ${capitalize(gender)}`;
    resultContainer.classList.remove('hidden');
}

function getSelectedChildGender() {
    for (let r of childGenderRadios) {
        if (r.checked) return r.value;
    }
    return null;
}

function resetRaffleForm() {
    ageRangeSelect.value = '';
    childGenderRadios.forEach(r => r.checked = false);
    resultContainer.classList.add('hidden');
    errorContainer.classList.add('hidden');
}

function showError(msg) {
    resultContainer.classList.add('hidden');
    errorMessageElement.textContent = msg;
    errorContainer.classList.remove('hidden');
}

function hideError() {
    errorContainer.classList.add('hidden');
}

function showSuccessMessage(msg) {
    const div = document.createElement('div');
    div.className = 'toast';
    div.textContent = msg;
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 3000);
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function escapeHtml(text) {
    return text.replace(/[&<>"']/g, m =>
        ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' })[m]
    );
}

document.addEventListener('DOMContentLoaded', () => {
    renderGiftsList();
    resetRaffleForm();
});
