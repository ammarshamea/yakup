import { copy } from "@/content/ar";

export function FaqList() {
  return (
    <div className="faq-list">
      {copy.faqs.map((item) => (
        <details className="faq-item" key={item.q}>
          <summary>
            <h3>{item.q}</h3>
            <span className="faq-icon" aria-hidden="true" />
          </summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
