import FillText from './FillText.jsx'
import { promise } from '../data.js'

// 화면 한 장을 채우는 문장. 들어오면 자동으로 파랗게 채워짐
export default function Promise() {
  return (
    <section className="promise">
      <div className="pin-stage">
        <FillText text={promise} delay={0.2} className="promise-text" />
      </div>
    </section>
  )
}
