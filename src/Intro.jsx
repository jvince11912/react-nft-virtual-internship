
import './Intro.css'

export default function Intro() { 
  const features = [
    {
      icon: 'fa fa-wallet',
      title: 'Set up your wallet',
      dataAos: 'fade-up',
    },
    {
      icon: 'fa fa-cloud-upload-alt',
      title: "Add your NFT's",
      dataAos: 'fade-down',
    },
    {
      icon: 'fa fa-tag',
      title: "Sell your NFT's",
      dataAos: 'flip-right',
    },
  ]

  return (
    <section className="intro-section" id="section-intro">
      <div className="container">
        <div className="intro-section__grid">
          {features.map((feature) => (
            <article className="intro-feature" key={feature.title} data-aos={feature.dataAos} style={{"visibility": "visible", "animationDelay": "6.5s"}}>
              <span className="intro-feature__icon" aria-hidden="true">
                <i className={feature.icon}></i>
              </span>
              <h4>{feature.title}</h4>
              <p>
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium, totam rem.
              </p>
              <i class="wm icon_wallet"></i>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}