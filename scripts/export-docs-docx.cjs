// Optional authoring tool. Resolve docx from a trusted local installation (NODE_PATH).
// It is not a dependency of the website or its build.
const fs = require('node:fs');
const path = require('node:path');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, LevelFormat,
  AlignmentType, Table, TableRow, TableCell, WidthType, ShadingType,
  Header, Footer, PageNumber } = require('docx');
const root = path.join(__dirname, '..');
const content = JSON.parse(fs.readFileSync(path.join(root, 'components/docs/content.json'), 'utf8')).vi['mcp-api'];
const para = (text, options = {}) => new Paragraph({ ...options, children: [new TextRun(text)] });
const children = [para('STACloud Server MCP v7.2.0', { heading: HeadingLevel.TITLE }),
  para('Đặc tả API đã rà soát · 13/12/2026'),
  para('https://stacloud.eu.cc/docs/mcp-api/'),
  para('Đối chiếu mã nguồn Panel và tài liệu chủ dịch vụ cung cấp. Không chứa token thật. Các ví dụ là hướng dẫn tích hợp, không phải cam kết mọi AI Client hỗ trợ cùng cấu hình.')];
for (const section of content.sections) {
  children.push(para(section.title, { heading: HeadingLevel.HEADING_1 }));
  for (const text of section.paragraphs || []) children.push(para(text));
  for (const text of section.bullets || []) children.push(para(text, { numbering: { reference: 'bullets', level: 0 } }));
  for (const [i, text] of (section.steps || []).entries()) children.push(para(`${i + 1}. ${text}`));
  if (section.table) {
    const { headers, rows } = section.table;
    const widths = headers.length === 4 ? [1500, 2350, 1250, 4260] : [2600, 6760];
    const row = (values, header = false) => new TableRow({ tableHeader: header, children: values.map((text, i) => new TableCell({
      width: { size: widths[i], type: WidthType.DXA },
      shading: { type: ShadingType.CLEAR, fill: header ? 'E5F3F8' : 'FFFFFF' },
      children: [new Paragraph({ children: [new TextRun({ text, bold: header, size: 19 })] })],
    })) });
    children.push(new Table({ columnWidths: widths, width: { size: 9360, type: WidthType.DXA },
      margins: { top: 80, bottom: 80, left: 100, right: 100 }, rows: [row(headers, true), ...rows.map(v => row(v))] }));
  }
  for (const code of section.code || []) {
    children.push(para(code.label || code.language, { heading: HeadingLevel.HEADING_2 }));
    for (const line of code.value.split('\n')) children.push(new Paragraph({
      spacing: { before: 0, after: 0 },
      children: [new TextRun({ text: line || ' ', font: 'Consolas', size: 17 })],
    }));
  }
}
const doc = new Document({ creator: 'STA Cloud', title: content.title,
  styles: { default: { document: { run: { font: 'Arial', size: 21 }, paragraph: { spacing: { after: 120 } } } },
    paragraphStyles: [
      { id: 'Title', name: 'Title', basedOn: 'Normal', run: { bold: true, size: 36, color: '093A50' } },
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', run: { bold: true, size: 28, color: '093A50' }, paragraph: { outlineLevel: 0, spacing: { before: 240, after: 120 } } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', run: { bold: true, size: 23 }, paragraph: { outlineLevel: 1, spacing: { before: 160, after: 80 } } },
    ] },
  numbering: { config: [{ reference: 'bullets', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
    style: { paragraph: { indent: { left: 360, hanging: 180 } } } }] }] },
  sections: [{ properties: { page: { margin: { top: 1000, bottom: 1000, left: 1440, right: 1440 } } },
    headers: { default: new Header({ children: [para('STA CLOUD · SERVER MCP · API REFERENCE')] }) },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.RIGHT,
      children: [new TextRun('STA Cloud · '), new TextRun({ children: [PageNumber.CURRENT] })] })] }) }, children }],
});
Packer.toBuffer(doc).then(bytes => {
  fs.writeFileSync(path.join(root, 'public/downloads/stacloud-mcp-api-v7.2.docx'), bytes);
  console.log('Generated reviewed API DOCX.');
}).catch(error => { console.error(error.message); process.exitCode = 1; });
