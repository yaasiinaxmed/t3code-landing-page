import Image from 'next/image'
import { phoneScreens } from './content'

export function Phone({ screen, alt, eager = false }: { screen: keyof typeof phoneScreens; alt: string; eager?: boolean }) {
  return (
    <div className="phone">
      <div className="phone-body">
        <div className="phone-screen">
          <Image src={phoneScreens[screen].image} alt={alt} width={1206} height={2622} loading={eager ? 'eager' : 'lazy'} />
          <span className="phone-island" />
        </div>
      </div>
    </div>
  )
}
