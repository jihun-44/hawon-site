import FillText from './FillText.jsx'
import Placeholder from './Placeholder.jsx'
import Rise from './Rise.jsx'
import { message } from '../data.js'

// 들어오면 한 줄씩 차례로 자동으로 파랗게 채워짐
export default function Message() {
  const n = message.lines.length

  return (
    <section className="message">
      <div className="wrap pin-stage">
        <div>
          <h2 className="section-title"><Rise>하고 싶은 말</Rise></h2>
          {n ? (
            message.lines.map((l, i) => <FillText key={l} text={l} delay={i * 0.6} className="message-line" />)
          ) : (
            <Placeholder>하고 싶은 말이 들어갈 자리예요. data.js의 message.lines에 한 줄씩 넣어주세요.</Placeholder>
          )}
        </div>
      </div>
    </section>
  )
}
