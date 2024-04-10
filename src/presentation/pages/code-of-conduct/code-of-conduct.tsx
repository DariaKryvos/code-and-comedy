import { PageLayout } from '~/presentation/layouts/page.tsx'
import styles from './code-of-conduct.module.scss'
import { Heading } from '@radix-ui/themes'

export default function CodeOfConduct() {
  return (
    <PageLayout pageTitle={'Code of conduct'}>
      <div className={styles.container}>
        <section>
          <p>
            Code and Comedy is a community event intended for networking and
            collaboration in the developer community.
          </p>
          <p>
            We value the participation of each member of the Code and Comedy
            community and want all participants to have an enjoyable and
            fulfilling experience. Accordingly, all attendees are expected to
            show respect and courtesy to other attendees throughout the
            conference and at all conference events.
          </p>
          <p>
            To make clear what is expected, all staff, attendees, speakers,
            exhibitors, organisers, and volunteers at Code and Comedy are
            required to conform to the following Code of Conduct. Organisers
            will enforce this code throughout the event.
          </p>
        </section>

        <section>
          <Heading as="h2" size="4">
            <span className={styles.cardLink}>OUR COMMUNITY</span>
          </Heading>
          <p>
            Members of the Code and Comedy community are open, considerate, and
            respectful. Behaviors that reinforce these values contribute to a
            positive environment, and include:
          </p>
          <ul>
            <li>
              Being open. Members of the community are open to collaboration
            </li>
            <li>
              Focusing on what is best for the community. We’re respectful of
              the processes set forth in the community, and we work within them
            </li>
            <li>
              Acknowledging time and effort. We’re respectful of the volunteer
              efforts that permeate the Code and Comedy community. We’re
              thoughtful when addressing the efforts of others, keeping in mind
              that oftentimes the labour was completed simply for the good of
              the community
            </li>
            <li>
              Showing empathy towards other community members. We’re attentive
              in our communications, whether in person or online, and we’re
              tactful when approaching differing views
            </li>
            <li>
              Being respectful. We’re respectful of others, their positions,
              their skills, their commitments, and their efforts. We’re
              receptive to constructive comments and criticism, as the
              experiences and skill sets of other members contribute to the
              whole of our efforts
            </li>
            <li>
              Being respectful of others, their positions, their skills, their
              commitments, and their efforts
            </li>
            <li>
              Gracefully accepting constructive criticism. When we disagree, we
              are courteous in raising our issues
            </li>
            <li>
              Using welcoming and inclusive language. We’re accepting of all who
              wish to take part in our activities, fostering an environment
              where anyone can participate and everyone can make a difference
            </li>
          </ul>
        </section>

        <section>
          <Heading as="h2" size="4">
            OUR STANDARDS
          </Heading>

          <p>
            Every member of our community has the right to have their identity
            respected. The Code and Comedy community is dedicated to providing a
            positive experience for everyone, regardless of age, gender identity
            and expression, sexual orientation, disability, physical appearance,
            body size, ethnicity, nationality, race, religion (or lack thereof),
            education, cultural and cognitive variations, or socio-economic
            status.
          </p>
        </section>

        <section>
          <Heading as="h2" size="4">
            INAPPROPRIATE BEHAVIOR
          </Heading>
          <p>Examples of unacceptable behaviour by participants include:</p>
          <ul>
            <li>Harassment of any participants in any form</li>

            <li>Deliberate intimidation, stalking, or following</li>

            <li>
              Logging or taking screenshots of online activity for harassment
              purposes
            </li>

            <li>
              Publishing others’ private information, such as a physical or
              electronic address, without explicit permission
            </li>

            <li>Violent threats or language directed against another person</li>

            <li>
              Incitement of violence or harassment towards any individual,
              including encouraging a person to commit suicide or to engage in
              self-harm
            </li>

            <li>
              Creating additional online accounts in order to harass another
              person or circumvent a ban
            </li>

            <li>
              Language and imagery in online communities or in any conference
              venue, including talks, that sexualises, insults, demeans, or
              attacks groups or specific individuals
            </li>

            <li>
              Insults, put downs, or jokes that are based upon stereotypes, that
              are exclusionary, or that hold others up for ridicule
            </li>

            <li>Unwelcome sexual attention or advances</li>

            <li>
              Unwelcome physical contact, including simulated physical contact
              (e.g., textual descriptions like “hug” or “backrub”) without
              consent or after a request to stop
            </li>

            <li>
              Pattern of inappropriate social contact, such as
              requesting/assuming inappropriate levels of intimacy with others
            </li>

            <li>
              Sustained disruption of online community discussions, in-person
              presentations, or other in-person events
            </li>

            <li>Continued one-on-one communication after requests to cease</li>

            <li>
              Other conduct that is inappropriate for a professional audience
              including people of many different backgrounds{' '}
            </li>
          </ul>

          <p>
            Community members asked to stop any inappropriate behaviour are
            expected to comply immediately.
          </p>
        </section>

        <section>
          <Heading as="h2" size="4">
            BE PROFESSIONAL AND DON'T SPAM
          </Heading>
          <p>
            We consider Code and Comedy a great setting to showcase the work of
            the community and would like to encourage networking and business
            related discussions, as well as keep the conference presentations
            meaningful and interesting for everyone. We therefore:
          </p>
          <ul>
            <li>
              Primarily make company marketing, promotional or recruiting
              related activities at the conference available to our paid
              sponsors, unless agreed otherwise
            </li>
            <li>
              Request presentations - outside the official recruiting sessions -
              to focus on Code and Comedy related topics, not on recruitment
            </li>
          </ul>

          <p>
            The Code and Comedy organisation will be happy to answer any
            questions related to marketing or recruiting activities.
          </p>
        </section>

        <section>
          <Heading as="h2" size="4">
            CONSEQUENCES
          </Heading>
          <p>
            If a participant engages in behaviour that violates this Code of
            Conduct, the Code and Comedy organization team may take action they
            deem appropriate, including warning the offender or expulsion from
            the community and community events with no refund of event tickets.
          </p>
          <p>
            Thank you for helping make this a welcoming, friendly community for
            everyone.
          </p>
        </section>

        <section>
          <Heading as="h2" size="4">
            SCOPE
          </Heading>
          <p>
            This Code of Conduct applies to the following people at Code and
            Comedy:
          </p>
          <ul>
            <li>staff</li>
            <li>speakers</li>
            <li>panellists</li>
            <li>tutorial or workshop leaders</li>
            <li>poster presenters</li>
            <li>people invited to meetings or summits</li>
            <li>exhibitors</li>
            <li>organisers</li>
            <li>volunteers</li>
            <li>sponsors</li>
            <li>all attendees</li>
          </ul>
        </section>

        <section>
          <Heading as="h2" size="4">
            CONTACT INFORMATION
          </Heading>
          <p>
            If you believe that someone is violating the code of conduct, or
            have any other concerns, please contact a member of the Code and
            Comedy organisation immediately. They can be reached by emailing
            codeandcomedy@ordina.com which is monitored by Eva Munscher. In case
            of a conflict of interest, you can individually contact:
          </p>
          <ul>
            <li>Ingrid Peters – ingrid.peters@ordina.com </li>
          </ul>

          <p>
            Conference staff will be happy to help participants contact venue
            security or local law enforcement, provide escorts, or otherwise
            assist any attendee to feel safe for the duration of the conference.
            We value your attendance.
          </p>

          <p>Local Emergency Numbers:</p>
          <ul>
            <li>(European) emergency services: 112</li>
            <li>Non-emergency police services: 0900-8844 </li>
          </ul>
        </section>

        <section>
          <Heading as="h2" size="4">
            PROCEDURE FOR HANDLING INCIDENTS
          </Heading>
          <p>
            When the organization team receives a report of a possible Code of
            Conduct violation, it will:
          </p>
          <ul>
            <li>Acknowledge the receipt of the report</li>
            <li>Evaluate conflicts of interest</li>
            <li>
              Call a meeting with the organization team who do not have a
              conflict of interest
            </li>
            <li>Evaluate the reported incident.</li>
            <li>Propose a behavioral modification plan</li>
            <li>Propose consequences for the reported behavior</li>
            <li>
              Vote on behavioral modification plan and consequences for the
              reported person
            </li>
            <li>
              Contact online community administrators/moderators to approve the
              behavioral modification plan and consequences
            </li>
            <li>Follow up with the reported person</li>
            <li>Decide further responses</li>
            <li>Follow up with the reporter</li>
          </ul>
        </section>

        <section>
          <Heading as="h2" size="4">
            LICENSE
          </Heading>
          <p>
            This Code of Conduct is licensed under the{' '}
            <a href={'https://creativecommons.org/licenses/by-sa/3.0/'}>
              Creative Commons Attribution-ShareAlike 3.0 Unported License.
            </a>
          </p>
        </section>

        <section>
          <Heading as="h2" size="4">
            ATTRIBUTIONS
          </Heading>

          <p>
            This code of conduct is based on the{' '}
            <a
              href={'https://policies.python.org/us.pycon.org/code-of-conduct/'}
            >
              PyCon US Code of Conduct.
            </a>{' '}
            The PyCon US Code of Conduct was forked from the example policy from
            the{' '}
            <a
              href={
                'https://geekfeminism.fandom.com/wiki/Conference_anti-harassment/Policy'
              }
            >
              Geek Feminism wiki, created by the Ada Initiative and other
              volunteers
            </a>
            , which is under a{' '}
            <a href={'https://creativecommons.org/publicdomain/zero/1.0/'}>
              Creative Commons Zero license
            </a>
            .
          </p>

          <p>Language was incorporated from the following Codes of Conduct:</p>

          <ul>
            <li>
              <a href={'https://affectconf.com/coc/'}>
                Affect Conf Code of Conduct
              </a>
              , licensed under a{' '}
              <a href={'https://creativecommons.org/licenses/by-sa/3.0/'}>
                Creative Commons Attribution-ShareAlike 3.0 Unported License
              </a>
            </li>
            <li>
              <a
                href={
                  'https://www.contributor-covenant.org/version/1/4/code-of-conduct/'
                }
              >
                Contributor Covenant version 1.4
              </a>
              <span> , licensed </span>
              <a
                href={
                  'https://github.com/EthicalSource/contributor_covenant/blob/release/LICENSE.md'
                }
              >
                {' '}
                Creative Commons Attribution 4.0 Licence
              </a>
            </li>
            <li>
              <a href={'https://www.djangoproject.com/conduct/'}>
                Django Project Code of Conduct
              </a>
              ,<span>licensed under a </span>
              <a href={'https://creativecommons.org/licenses/by/3.0/'}>
                Creative Commons Attribution 3.0 Unported License
              </a>
            </li>
            <li>
              <a href={'https://lgbtq.technology/coc.html'}>
                LGBTQ in Tech Slack Code of Conduct
              </a>
              <span>, licensed under a </span>
              <a href={'https://creativecommons.org/publicdomain/zero/1.0/'}>
                Creative Commons Zero License
              </a>
            </li>
            <li>
              <a href={'https://us.pycon.org/2018/about/code-of-conduct/'}>
                PyCon 2018 Code of Conduct and PyCon 2022 Code of Conduct
              </a>
              <span>, licensed under a </span>
              <a href={'https://us.pycon.org/2022/about/code-of-conduct/'}>
                Creative Commons Attribution 3.0 Unported License
              </a>
            </li>
            <li>
              <a href={'https://www.rust-lang.org/policies/code-of-conduct'}>
                Rust Code of Conduct
              </a>
            </li>
          </ul>
        </section>
      </div>
    </PageLayout>
  )
}
