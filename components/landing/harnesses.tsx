import Image from 'next/image'
import { harnesses } from './content'

export function Harnesses() {
  return (
    <section className="byo" aria-labelledby="byo-title">
      <h2 id="byo-title"><span>Bring your</span> <span>own sub.</span></h2>
      <ul>
        {harnesses.map(({ id, name, login, icon }) => (
          <li key={id}>
            <span className="tile tilt"><Image src={icon} alt="" width={70} height={70} /></span>
            <strong>{name}</strong>
            <code>{login}</code>
          </li>
        ))}
      </ul>
    </section>
  )
}
