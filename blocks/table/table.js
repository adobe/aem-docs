/**
 * Moves an authored cell's content into a table cell.
 * @param {HTMLElement} cell The authored cell.
 * @param {string} scope 'col' or 'row' for a header cell; empty for a data cell.
 * @returns {HTMLTableCellElement} The table cell.
 */
function buildCell(cell, scope) {
  const tableCell = document.createElement(scope ? 'th' : 'td');
  tableCell.append(...cell.childNodes);
  if (!scope) return tableCell;
  tableCell.setAttribute('scope', scope);
  // a row header is named by its first identified element, such as a generated field name
  const label = scope === 'row' && tableCell.querySelector('[id]');
  if (label) tableCell.setAttribute('aria-labelledby', label.id);
  return tableCell;
}

/**
 * Builds a table from the block's rows.
 * @param {HTMLElement} block The table block, with one div per row and one div per cell.
 */
export default function decorate(block) {
  const noHeaders = block.classList.contains('no-headers');
  const headerRow = !noHeaders && !block.classList.contains('no-header-row');
  const headerCol = !noHeaders && !block.classList.contains('no-header-col');
  const rows = [...block.children].map((row, i) => {
    const tr = document.createElement('tr');
    tr.append(...[...row.children].map((cell, col) => {
      if (i === 0 && headerRow) return buildCell(cell, 'col');
      return buildCell(cell, col === 0 && headerCol ? 'row' : '');
    }));
    return tr;
  });
  const table = document.createElement('table');
  if (headerRow && rows.length) {
    const head = document.createElement('thead');
    head.append(rows.shift());
    table.append(head);
  }
  const body = document.createElement('tbody');
  body.append(...rows);
  table.append(body);
  block.replaceChildren(table);
}
