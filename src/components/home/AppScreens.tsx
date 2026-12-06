// Two more app screens for the phones beside the chat: the reader (with "Ask" on a selected line)
// and today's passage. Quoted text is exact text from the bundled translations (rule 4).
import { IconBook, IconFeather } from '../Icons';

export function ReaderScreen({ book, section, quote, author }: { book: string; section: string; quote: string; author: string }) {
  return (
    <div className="scr scr-reader">
      <div className="scr-top">
        <span className="scr-back">‹</span>
        <span className="scr-title">{book}</span>
        <IconBook size={15} />
      </div>
      <span className="scr-kicker">{section}</span>
      <p className="scr-text">
        <mark>{quote}</mark>
      </p>
      <div className="scr-pop">
        <span>Explain simply</span>
        <span className="on">Ask {author}</span>
        <span>Save</span>
      </div>
      <div className="scr-lines" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="scr-progress">
        <i />
      </div>
    </div>
  );
}

export function DailyScreen({ quote, cite, question, portrait, name }: { quote: string; cite: string; question: string; portrait: string; name: string }) {
  return (
    <div className="scr scr-daily">
      <div className="scr-top">
        <span className="scr-title">Today</span>
        <span className="scr-streak">✦ 12</span>
      </div>
      <div className="scr-week" aria-hidden="true">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
          <span key={i} className={i < 5 ? 'done' : i === 5 ? 'now' : undefined}>
            {d}
          </span>
        ))}
      </div>
      <div className="scr-card">
        <div className="scr-who">
          <span className="orb" style={{ width: 30, height: 30 }}>
            <img src={portrait} alt="" />
          </span>
          <span>{name}</span>
        </div>
        <p className="scr-quote">“{quote}”</p>
        <span className="scr-cite">{cite}</span>
      </div>
      <div className="scr-ask">
        <IconFeather size={14} />
        <span>{question}</span>
      </div>
    </div>
  );
}
