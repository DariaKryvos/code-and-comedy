import { PageLayout } from '~/presentation/layouts/page.tsx'
import styles from './code-of-conduct.module.scss'

export default function CodeOfConduct() {
  return (
    <PageLayout pageTitle={''}>
      <div className={styles.container}>
        <h1>Code of Conduct</h1>
        <p>
          Code and Comedy is a community event intended for networking and
          collaboration in the developer community.
        </p>
        <p>
          We value the participation of each member of the Code and Comedy
          community and want all participants to have an enjoyable and
          fulfilling experience. Accordingly, all attendees are expected to show
          respect and courtesy to other attendees throughout the conference and
          at all conference events.
        </p>
        <p>
          To make clear what is expected, all staff, attendees, speakers,
          exhibitors, organisers, and volunteers at Code and Comedy are required
          to conform to the following Code of Conduct. Organisers will enforce
          this code throughout the event.
        </p>
        <h3>OUR COMMUNITY</h3>
        <ul>
          <li>- Being open to collaboration.</li>
          <li>- Focusing on what is best for the community.</li>
          <li>- Acknowledging time and effort.</li>
          <li>- Showing empathy towards other community members.</li>
          <li>- Being considerate of their peers.</li>
          <li>
            - Being respectful of others, their positions, their skills, their
            commitments, and their efforts.
          </li>
          <li>- Gracefully accepting constructive criticism.</li>
          <li>- Using welcoming and inclusive language.</li>
        </ul>
        <h3>OUR STANDARDS</h3>
        <p>
          Every member of our community has the right to have their identity
          respected. The Code and Comedy community is dedicated to providing a
          positive experience for everyone, regardless of personal
          characteristics.
        </p>
        <h3>INAPPROPRIATE BEHAVIOR</h3>
        <p>
          Examples of unacceptable behaviour by participants include harassment
          in any form, intimidation, stalking, following, logging or taking
          screenshots of online activity for harassment purposes, and other
          outlined behaviors.
        </p>
        <h3>BE PROFESSIONAL AND DON'T SPAM</h3>
        <p>
          We primarily make company marketing, promotional or recruiting related
          activities at the conference available to our paid sponsors, unless
          agreed otherwise.
        </p>
        <h3>CONSEQUENCES</h3>
        <p>
          If a participant engages in behavior that violates this Code of
          Conduct, the Code and Comedy organization team may take action they
          deem appropriate, including warning the offender or expulsion from the
          community and community events with no refund of event tickets.
        </p>
        <h3>SCOPE</h3>
        <p>
          This Code of Conduct applies to all staff, speakers, panelists,
          tutorial or workshop leaders, poster presenters, people invited to
          meetings or summits, exhibitors, organisers, volunteers, sponsors, and
          all attendees.
        </p>
        <h3>CONTACT INFORMATION</h3>
        <p>
          If you believe that someone is violating the code of conduct, or have
          any other concerns, please contact a member of the Code and Comedy
          organisation immediately. They can be reached by emailing
          codeandcomedy@ordina.com which is monitored by Eva Munscher. In case
          of a conflict of interest, you can individually contact: Ingrid Peters
          – ingrid.peters@ordina.com
        </p>
        <h3>PROCEDURE FOR HANDLING INCIDENTS</h3>
        <p>
          Detailed steps the organization team will follow upon receiving a
          report of a possible Code of Conduct violation.
        </p>
      </div>
    </PageLayout>
  )
}
