import React from 'react';
import { Fragment } from 'react';
import Footer from 'components/blocks/footer/Footer';
import Testerikaheader from 'components/testerikaheader/Testerikaheader';
import Testerikamianheader from 'components/testerikaheader/Testerikamianheader';
import Blogs from 'components/blogs/Blogs';

const blog = () => {
  return (
    <Fragment>
    <Testerikaheader />
    <Testerikamianheader />
    <Blogs />
    <Footer/>
    </Fragment>
  )
}

export default blog