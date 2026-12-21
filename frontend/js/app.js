import { createLivre, deleteLivre, fetchLivres, updateLivre } from './api.js';

const form = document.getElementById('livre-form');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const tbody = document.getElementById('livres-tbody');
const statusBox = document.getElementById('status-box');

const fields = {
  id: document.getElementById('livre-id'),
  titre: document.getElementById('titre'),
  auteur: document.getElementById('auteur'),
  prix: document.getElementById('prix'),
  quantite: document.getElementById('quantite'),
};

let livresCache = [];

function setStatus(type, message, errors = null) {
  let details = '';
  if (errors) {
    const items = Object.values(errors).flat().map((msg) => `<li>${msg}</li>`).join('');
    details = `<ul class="mb-0 mt-1">${items}</ul>`;
  }
  statusBox.className = `alert alert-${type}`;
  statusBox.innerHTML = `${message}${details}`;
}

function resetForm() {
  form.reset();
  fields.id.value = '';
  formTitle.textContent = 'Ajouter un livre';
  submitBtn.textContent = 'Ajouter';
  cancelBtn.classList.add('d-none');
}

function startEdit(livre) {
  fields.id.value = livre.id;
  fields.titre.value = livre.titre;
  fields.auteur.value = livre.auteur;
  fields.prix.value = livre.prix;
  fields.quantite.value = livre.quantite;
  formTitle.textContent = `Modifier le livre #${livre.id}`;
  submitBtn.textContent = 'Enregistrer';
  cancelBtn.classList.remove('d-none');
  fields.titre.focus();
}

function renderLivres(livres) {
  if (!livres.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">Aucun livre disponible.</td></tr>';
    return;
  }

  tbody.innerHTML = livres.map((livre) => `
    <tr>
      <td>${livre.id}</td>
      <td>${livre.titre}</td>
      <td>${livre.auteur}</td>
      <td>${livre.prix}</td>
      <td>${livre.quantite}</td>
      <td class="text-end">
        <button type="button" class="btn btn-sm btn-outline-primary edit-btn" data-id="${livre.id}">Modifier</button>
        <button type="button" class="btn btn-sm btn-outline-danger delete-btn ms-1" data-id="${livre.id}">Supprimer</button>
      </td>
    </tr>
  `).join('');
}

async function loadLivres(prefix = '') {
  try {
    livresCache = await fetchLivres();
    renderLivres(livresCache);
    setStatus('success', `${prefix}${livresCache.length} livre(s) chargé(s).`);
  } catch (error) {
    setStatus('danger', error.message);
  }
}

tbody.addEventListener('click', async (event) => {
  const editBtn = event.target.closest('.edit-btn');
  if (editBtn) {
    const livre = livresCache.find((item) => String(item.id) === editBtn.dataset.id);
    if (livre) startEdit(livre);
    return;
  }

  const deleteBtn = event.target.closest('.delete-btn');
  if (!deleteBtn) return;

  const id = deleteBtn.dataset.id;
  if (!window.confirm(`Supprimer le livre #${id} ?`)) return;

  try {
    await deleteLivre(id);
    if (fields.id.value === String(id)) {
      resetForm();
    }
    await loadLivres('Livre supprimé. ');
  } catch (error) {
    setStatus('danger', error.message);
  }
});

cancelBtn.addEventListener('click', resetForm);

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const livre = {
    titre: fields.titre.value.trim(),
    auteur: fields.auteur.value.trim(),
    prix: Number(fields.prix.value),
    quantite: Number(fields.quantite.value),
  };

  const id = fields.id.value;

  try {
    if (id) {
      await updateLivre(id, livre);
      resetForm();
      await loadLivres('Livre modifié. ');
    } else {
      await createLivre(livre);
      resetForm();
      await loadLivres('Livre ajouté. ');
    }
  } catch (error) {
    setStatus('danger', error.message, error.errors);
  }
});

loadLivres();