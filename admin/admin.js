import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const CONFIG = { url: 'https://SEU-PROJETO.supabase.co', anonKey: 'SUA_ANON_KEY_PUBLICA' };
const configured = /^https:\/\/[^\s]+\.supabase\.co$/.test(CONFIG.url) && CONFIG.anonKey.length > 20 && !CONFIG.anonKey.includes('SUA_ANON_KEY');
const supabase = configured ? createClient(CONFIG.url, CONFIG.anonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }) : null;
const $ = selector => document.querySelector(selector);
let products = [];

function message(target, text, error = false) { const element = $(target); element.textContent = text; element.dataset.error = error ? 'true' : 'false'; }
function safeAssetUrl(value) {
  const raw = String(value || '').trim(); if (!raw) return null;
  if (/^https:\/\//i.test(raw)) return raw;
  if (/^(assets|perfumes)\/[a-z0-9_./-]+\.(?:webp|png|jpe?g|avif)$/i.test(raw)) return raw;
  throw new Error('Imagem deve usar HTTPS ou um caminho local permitido.');
}
function text(value) { return String(value ?? '').trim() || null; }

function renderProducts() {
  const list = $('#products-list'); list.replaceChildren(); $('#product-count').textContent = `${products.length} registro(s)`;
  if (!products.length) { list.textContent = 'Nenhum produto cadastrado.'; return; }
  products.forEach(product => {
    const row = document.createElement('article'); row.className = 'product-row';
    const image = document.createElement('img'); image.src = product.main_image_url || product.images?.[0] || '../assets/images/placeholder.svg'; image.alt = product.name || 'Produto'; image.onerror = () => { image.src = '../assets/images/placeholder.svg'; };
    const info = document.createElement('div'); const title = document.createElement('h3'); title.textContent = product.name; const meta = document.createElement('small'); meta.textContent = `${product.brand} · ${product.category} · ${product.review_status || 'pending'} · ${product.published ? 'Publicado' : 'Rascunho'}`; info.append(title, meta);
    const actions = document.createElement('div'); const edit = document.createElement('button'); edit.type = 'button'; edit.textContent = 'Editar'; edit.onclick = () => editProduct(product.id); const remove = document.createElement('button'); remove.type = 'button'; remove.textContent = 'Excluir'; remove.onclick = () => removeProduct(product.id); actions.append(edit, remove); row.append(image, info, actions); list.append(row);
  });
}

async function load() { const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false }); if (error) { message('#form-message', error.message, true); return; } products = data || []; renderProducts(); }
function fill(product = {}) {
  $('#product-id').value = product.id || ''; $('#product-name').value = product.name || ''; $('#product-brand').value = product.brand || 'O Boticário'; $('#product-category').value = product.category || 'feminino'; $('#product-line').value = product.line || ''; $('#product-volume').value = product.volume || ''; $('#product-price').value = product.price ?? ''; $('#product-family').value = product.family || ''; $('#product-description').value = product.description || ''; $('#product-notes-top').value = product.notes_top || ''; $('#product-notes-heart').value = product.notes_heart || ''; $('#product-notes-base').value = product.notes_base || ''; $('#product-image').value = product.main_image_url || ''; $('#product-images').value = (product.images || []).filter(image => image !== product.main_image_url).join('\n'); $('#product-available').checked = product.available === true; $('#product-review-status').value = product.review_status || 'pending'; $('#product-published').checked = product.published === true; $('#product-files').value = ''; $('#product-form').hidden = false;
}
function editProduct(id) { fill(products.find(product => product.id === id)); }
async function removeProduct(id) { if (!confirm('Excluir este produto?')) return; const { error } = await supabase.from('products').delete().eq('id', id); if (error) { message('#form-message', error.message, true); return; } await load(); }
async function uploadFiles(files, productId) {
  const urls = []; for (const file of files) { if (!file.type.startsWith('image/') || file.size > 5 * 1024 * 1024) throw new Error('Cada imagem deve ser JPG, PNG, WebP ou AVIF e ter até 5 MB.'); const safeName = file.name.toLowerCase().replace(/[^a-z0-9._-]/g, '-'); const path = `${productId}/${crypto.randomUUID()}-${safeName}`; const result = await supabase.storage.from('product-images').upload(path, file, { cacheControl: '31536000', upsert: false, contentType: file.type }); if (result.error) throw result.error; const publicUrl = supabase.storage.from('product-images').getPublicUrl(path).data.publicUrl; urls.push(publicUrl); } return urls;
}

$('#login-form').onsubmit = async event => { event.preventDefault(); if (!configured) { message('#login-message', 'Configure a URL e a chave anon pública do Supabase.', true); return; } const { error } = await supabase.auth.signInWithPassword({ email: $('#email').value, password: $('#password').value }); if (error) { message('#login-message', 'Não foi possível entrar. Confira os dados.', true); return; } show(); };
async function show() { if (!configured) { $('#login-view').hidden = false; $('#dashboard-view').hidden = true; message('#login-message', 'Painel desativado até a configuração do Supabase.', true); return; } const { data } = await supabase.auth.getSession(); $('#login-view').hidden = Boolean(data.session); $('#dashboard-view').hidden = !data.session; if (data.session) await load(); }
$('#logout').onclick = async () => { await supabase.auth.signOut(); show(); };
$('#new-product').onclick = () => fill(); $('#cancel-form').onclick = () => { $('#product-form').hidden = true; message('#form-message', ''); };
$('#product-form').onsubmit = async event => { event.preventDefault(); message('#form-message', 'Salvando…'); try { const current = products.find(product => product.id === $('#product-id').value); const main = safeAssetUrl($('#product-image').value); const secondary = $('#product-images').value.split(/\r?\n/).map(safeAssetUrl).filter(Boolean); const status = $('#product-review-status').value; const published = $('#product-published').checked && status === 'approved'; const record = { name: text($('#product-name').value), brand: $('#product-brand').value, category: $('#product-category').value, line: text($('#product-line').value), volume: text($('#product-volume').value), price: $('#product-price').value ? Number($('#product-price').value) : null, family: text($('#product-family').value), description: text($('#product-description').value), notes_top: text($('#product-notes-top').value), notes_heart: text($('#product-notes-heart').value), notes_base: text($('#product-notes-base').value), main_image_url: main, images: [main, ...secondary].filter(Boolean), available: $('#product-available').checked, review_status: status, published }; let result = $('#product-id').value ? await supabase.from('products').update(record).eq('id', $('#product-id').value).select().single() : await supabase.from('products').insert(record).select().single(); if (result.error) throw result.error; const uploaded = await uploadFiles($('#product-files').files, result.data.id); if (uploaded.length) { const images = [...new Set([...(result.data.images || []), ...uploaded])]; const update = await supabase.from('products').update({ images, main_image_url: result.data.main_image_url || images[0] }).eq('id', result.data.id); if (update.error) throw update.error; } $('#product-form').hidden = true; await load(); message('#form-message', 'Produto salvo.'); } catch (error) { message('#form-message', error.message || 'Não foi possível salvar.', true); } };

const settingsTab = $('[data-tab="settings"]'); settingsTab.onclick = async () => { const { data, error } = await supabase.from('store_settings').select('value').eq('key', 'theme').maybeSingle(); if (error) { message('#form-message', error.message, true); return; } const theme = prompt('Tema da vitrine (christmas ou classic):', data?.value?.name || 'christmas'); if (!['christmas', 'classic'].includes(theme)) return; const result = await supabase.from('store_settings').upsert({ key: 'theme', value: { name: theme } }, { onConflict: 'key' }); message('#form-message', result.error ? result.error.message : `Tema ${theme} salvo.` , Boolean(result.error)); };
show();
