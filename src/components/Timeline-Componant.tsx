import "../index.css"
import Briefcase from "../assets/Breifcase.png"

function TimelineComponant() {
  return (
    <div>
      <section id="cd-timeline" className="cd-timeline cd-container">
        <div className="cd-timeline-block">
          <div className="cd-timeline-img cd-picture">
            <img src={Briefcase} alt="Picture" />
          </div>

          <div className="cd-timeline-content">
            <h2 className="Timeline-Title">Title of section 1</h2>
            <p className="Timeline-Paragraph">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iusto,
              optio, dolorum provident rerum aut hic quasi placeat iure tempora
              laudantium ipsa ad debitis unde? Iste voluptatibus minus veritatis
              qui ut.
            </p>
            <a href="#0" className="cd-read-more">
              Read more
            </a>
            <span className="cd-date">Jan 14</span>
          </div>
        </div>

        <div className="cd-timeline-block">
          <div className="cd-timeline-img cd-movie">
            <img src={Briefcase} alt="Picture" />
          </div>

          <div className="cd-timeline-content">
            <h2 className="Timeline-Title">Title of section 2</h2>
            <p className="Timeline-Paragraph">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iusto,
              optio, dolorum provident rerum aut hic quasi placeat iure tempora
              laudantium ipsa ad debitis unde?
            </p>
            <a href="#0" className="cd-read-more">
              Read more
            </a>
            <span className="cd-date">Jan 18</span>
          </div>
        </div>
        <div className="cd-timeline-block">
          <div className="cd-timeline-img cd-picture">
            <img src={Briefcase} alt="Picture" />
          </div>

          <div className="cd-timeline-content">
            <h2 className="Timeline-Title">Title of section 3</h2>
            <p className="Timeline-Paragraph">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Excepturi, obcaecati, quisquam id molestias eaque asperiores
              voluptatibus cupiditate error assumenda delectus odit similique
              earum voluptatem doloremque dolorem ipsam quae rerum quis. Odit,
              itaque, deserunt corporis vero ipsum nisi eius odio natus ullam
              provident pariatur temporibus quia eos repellat consequuntur
              perferendis enim amet quae quasi repudiandae sed quod veniam
              dolore possimus rem voluptatum eveniet eligendi quis fugiat
              aliquam sunt similique aut adipisci.
            </p>
            <a href="#0" className="cd-read-more">
              Read more
            </a>
            <span className="cd-date">Jan 24</span>
          </div>
        </div>
        <div className="cd-timeline-block">
          <div className="cd-timeline-img cd-location">
            <img src={Briefcase} alt="Picture" />
          </div>

          <div className="cd-timeline-content">
            <h2 className="Timeline-Title">Title of section 4</h2>
            <p className="Timeline-Paragraph">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iusto,
              optio, dolorum provident rerum aut hic quasi placeat iure tempora
              laudantium ipsa ad debitis unde? Iste voluptatibus minus veritatis
              qui ut.
            </p>
            <a href="#0" className="cd-read-more">
              Read more
            </a>
            <span className="cd-date">Feb 14</span>
          </div>
        </div>

        <div className="cd-timeline-block">
          <div className="cd-timeline-img cd-location">
            <img src={Briefcase} alt="Picture" />
          </div>

          <div className="cd-timeline-content">
            <h2 className="Timeline-Title">Title of section 5</h2>
            <p className="Timeline-Paragraph">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iusto,
              optio, dolorum provident rerum.
            </p>
            <a href="#0" className="cd-read-more">
              Read more
            </a>
            <span className="cd-date">Feb 18</span>
          </div>
        </div>

        <div className="cd-timeline-block">
          <div className="cd-timeline-img cd-movie">
            <img src={Briefcase} alt="Picture" />
          </div>
          <div className="cd-timeline-content">
            <h2 className="Timeline-Title">Final Section</h2>
            <p className="Timeline-Paragraph">
              This is the content of the last section
            </p>
            <span className="cd-date">Feb 26</span>
          </div>
        </div>
      </section>
    </div>
  )
}

export default TimelineComponant
