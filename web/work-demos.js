'use strict';

const $ = id => document.getElementById(id);
const writeRow = (values, headers = false) => {
  const row = document.createElement('tr');
  for (const [index, value] of values.entries()) {
    const cell = document.createElement(headers && index === 0 ? 'th' : 'td');
    if (headers && index === 0) cell.scope = 'row';
    cell.textContent = value;
    row.append(cell);
  }
  return row;
};

const batch = [];
const batchType = $('batch-type');
const scanButton = $('scan-device');
const assetStatus = $('asset-status');
const downloadButton = $('download-batch');
const serials = ['SAMPLE-6Q1', 'SAMPLE-6Q2', 'SAMPLE-6Q3'];

function renderBatch() {
  const body = $('asset-rows');
  if (!batch.length) {
    const empty = writeRow(['No devices scanned yet.']);
    empty.firstElementChild.colSpan = 3;
    body.replaceChildren(empty);
  } else body.replaceChildren(...batch.map(write => writeRow(write)));
  batchType.disabled = batch.length > 0;
  scanButton.disabled = batch.length === serials.length;
  downloadButton.disabled = batch.length === 0;
}
scanButton.addEventListener('click', () => {
  if (batch.length >= serials.length) return;
  const serial = serials[batch.length];
  batch.push(['DEMO-' + String(batch.length + 1).padStart(3, '0'), batchType.value, serial]);
  renderBatch();
  assetStatus.textContent = batch.length === serials.length
    ? 'All three sample devices are ready to export.'
    : serial + ' added. ' + batch.length + ' of 3 demo devices scanned.';
});
$('reset-intake').addEventListener('click', () => {
  batch.length = 0;
  batchType.value = 'Laptop';
  renderBatch();
  assetStatus.textContent = 'Batch reset. Scan a fictional device to add a row.';
});
downloadButton.addEventListener('click', () => {
  if (!batch.length) return;
  const content = [['Asset ID','Device','Serial'], ...batch]
    .map(row => row.map(value => '"' + value.replaceAll('"', '""') + '"').join(','))
    .join('\r\n') + '\r\n';
  const url = URL.createObjectURL(new Blob([content], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'fictional-asset-batch.csv';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  assetStatus.textContent = batch.length + ' demo row(s) exported as CSV.';
});

const initial = {
  toner: { name: 'Toner cartridge', stock: 3, safety: 3 },
  labels: { name: 'Label roll', stock: 7, safety: 3 },
  cables: { name: 'USB-C cable', stock: 5, safety: 2 }
};
let inventory = structuredClone(initial);
const itemSelect = $('supply-item');
const stockStatus = $('stock-status');
function renderStock() {
  $('stock-rows').replaceChildren(...Object.values(inventory).map(item => {
    const low = item.stock < item.safety;
    const row = writeRow([item.name, item.stock, item.safety, low ? 'Restock' : 'OK'], true);
    if (low) row.lastElementChild.classList.add('alert');
    return row;
  }));
}
$('scan-supply').addEventListener('click', () => {
  const item = inventory[itemSelect.value];
  if (item.stock === 0) {
    stockStatus.textContent = item.name + ': already at zero. No checkout recorded.';
    return;
  }
  item.stock -= 1;
  renderStock();
  stockStatus.textContent = item.name + ': ' + item.stock + ' left. ' +
    (item.stock < item.safety ? 'Restock flag raised.' : 'At or above safety level.');
});
$('reset-stock').addEventListener('click', () => {
  inventory = structuredClone(initial);
  itemSelect.value = 'toner';
  renderStock();
  stockStatus.textContent = 'Stock reset. Try checking out one toner cartridge.';
});
renderBatch();
renderStock();

const noticeSamples = {
  salary: { employee:'Jordan Lee', date:'February 1, 2027', field:'Annual base salary', change:'$62,000 to $67,000',
    body:'Your annual base salary will change from $62,000 to $67,000. Your job title remains unchanged.' },
  role: { employee:'Alex Rivera', date:'February 8, 2027', field:'Job title', change:'Operations Assistant to Operations Coordinator',
    body:'Your job title will change from Operations Assistant to Operations Coordinator. There is no change to your base salary.' }
};
const noticeType = $('notice-type');
function noticeParagraph(text) {
  const p = document.createElement('p');
  p.textContent = text;
  return p;
}
function syncNoticeInput() {
  const sample = noticeSamples[noticeType.value];
  const records = [['Employee',sample.employee],['Effective date',sample.date],[sample.field,sample.change]];
  $('notice-data').replaceChildren(...records.map(([key,value]) => {
    const row=document.createElement('div'), term=document.createElement('dt'), detail=document.createElement('dd');
    term.textContent=key; detail.textContent=value; row.append(term,detail); return row;
  }));
  $('notice-heading').textContent='Employee change notice';
  $('notice-text').replaceChildren(noticeParagraph('Generate a notice to see the selected row become a document.'));
  $('notice-status').textContent='';
}
noticeType.addEventListener('change', syncNoticeInput);
$('generate-notice').addEventListener('click', () => {
  const s = noticeSamples[noticeType.value];
  $('notice-heading').textContent=noticeType.value==='salary' ? 'Salary change notice' : 'Role change notice';
  $('notice-text').replaceChildren(...[
    'Dear '+s.employee+',',
    'This notice confirms a change effective '+s.date+'.',
    s.body,
    'Fictional example for demonstration only.'
  ].map(noticeParagraph));
  $('notice-status').textContent='Example generated for '+s.employee+'.';
});
syncNoticeInput();
