import './ProductInfo.css';

const highlights = [
  ['Author', 'Julia Phillips'],
  ['Genre', 'Literary Fiction, Mystery, Suspense'],
  ['Language', 'English'],
  ['Format', 'Paperback'],
  ['Setting', 'Kamchatka Peninsula, Russia'],
  ['Recognition', 'National Book Award Finalist (2019)'],
  ['Reading Age', 'Adults and mature readers'],
];

const features = [
  ['Story Style', 'Interconnected chapters told through different women'],
  ['Timeline', 'One year, with each chapter covering a month'],
  ['Main Themes', 'Loss, family, community, identity and the safety of women'],
  ['Mood', 'Atmospheric, emotional and suspenseful'],
  ['Binding', 'Paperback'],
  ['Best For', 'Book clubs, travel reading, gifting and fiction lovers'],
];

// Publisher, pages, ISBN apni actual copy se dekh kar bharo
const itemDetails = [
  ['Book Title', 'Disappearing Earth'],
  ['Author', 'Julia Phillips'],
  ['Publisher', 'Add publisher name'],
  ['Number of Pages', 'Add page count'],
  ['ISBN-13', 'Add ISBN'],
  ['Item Weight', 'Add weight'],
  ['Dimensions', 'Add size'],
  ['Country of Origin', 'Add country'],
  ['Item Type', 'Novel'],
];

// ek hi block, teeno section isi se bante hain
function InfoBlock({ title, rows }) {
  return (
    <details className="info-block" open>
      <summary>{title}</summary>
      <table>
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}

export function TopHighlights() {
  return <InfoBlock title="Top highlights" rows={highlights} />;
}

export function MoreDetails() {
  return (
    <>
      <InfoBlock title="Features & Specs" rows={features} />
      <InfoBlock title="Item details" rows={itemDetails} />
    </>
  );
}