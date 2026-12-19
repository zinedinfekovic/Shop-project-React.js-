import React from 'react';
import styled from 'styled-components';
import { PageHero } from '../components';
import aboutImg from '../assets/hero-bcg.jpeg';

const AboutPage = () => {
  return (
    <main>
      <PageHero title='About' />
      <Wrapper className='page section section-center'>
        <img src={aboutImg} alt='aboutImg' />
        <article>
          <div className='title'>
            <h2>Our Story</h2>
            <div className='underline'></div>
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Libero
              cupiditate minus, sapiente quidem optio ullam culpa dicta!
              Veritatis ullam nobis magni quisquam ex velit rerum impedit
              molestiae. Dolore a iure blanditiis vero in vel ab quas quaerat
              aliquid veritatis repudiandae tempore alias nulla mollitia
              assumenda cupiditate, beatae officiis? Voluptate laboriosam facere
              provident repellat voluptatem esse deserunt error dolor! Deleniti
              iusto modi aspernatur, et accusamus laudantium possimus architecto
              commodi suscipit error aut nemo nesciunt, explicabo saepe magnam.
              Saepe commodi qui praesentium. Lorem ipsum dolor sit amet
              consectetur, adipisicing elit. Repellat aspernatur sunt nulla
              cumque doloremque facere eius laborum porro dolore corrupti.
            </p>
          </div>
        </article>
      </Wrapper>
      ;
    </main>
  );
};

const Wrapper = styled.section`
  display: grid;
  gap: 4rem;
  img {
    width: 100%;
    display: block;
    border-radius: var(--radius);
    height: 500px;
    object-fit: cover;
  }
  p {
    line-height: 2;
    max-width: 45em;
    margin: 0 auto;
    margin-top: 2rem;
    color: var(--clr-grey-5);
  }
  .title {
    text-align: left;
  }
  .underline {
    margin-left: 0;
  }
  @media (min-width: 992px) {
    grid-template-columns: 1fr 1fr;
  }
`;
export default AboutPage;
