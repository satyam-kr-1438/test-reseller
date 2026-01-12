import { FC } from 'react';
// -------- custom component -------- //
import NextLink from 'components/reuseable/links/NextLink';
import SocialLinks from 'components/reuseable/SocialLinks';
// -------- data -------- //
import footerNav, { footerNav2 } from 'data/footer';
import Link from 'next/link';


const Footer: FC = () => {
  return (
    <footer className='footer-testerika'>
      <div className="width-container section-spacing">
        <div className="row flex-center-between">
          <div className="col-lg-3 col-md-6 footer-istings">
            <h3>Company</h3>
            <hr />
            <ul>
              <li><Link href="/about-us">About Us</Link></li>
              <li><Link href="/contact-us">Contact Us</Link></li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-6 footer-istings">
            <h3>Important Links</h3>
            <hr />
            <ul>
              <li className='colored-footer-listing'> <Link href="/privacy-policy">Privacy policy</Link></li>
              <li className='colored-footer-listing'> <Link href="/terms-of-service">Terms & Condition</Link></li>
              <li className='colored-footer-listing'> <Link href="/refund-cancellation">Refund & cancellation</Link></li>
              <li className='colored-footer-listing'> <Link href="/acceptable-use-policy">User Policy</Link></li>
              
            </ul>
          </div>
          <div className="col-lg-3 col-md-6 footer-istings">
            <h3>Popular Test Series</h3>
            <hr />
            <ul>
              <li><Link href="/online-test-series">ALP CBAT Test series</Link></li>
              <li><Link href="/online-test-series">ASM CBAT Test Series</Link></li>
            </ul>
          </div>
        
        </div>
      </div>
      <div className="border-top-bottom section-spacing">
        <div className="width-container">
          <div className="row footer-logo-adress-social-media">
            <div className="col-lg-4 padding-0">
              {/* <img src="/img/websiteimage/testerika-white-logo.png" alt="Testerika-white-logo" /> */}
              <h4 className='text-white'>Testerika Edutech PVT. LTD</h4>
            </div>
            <div className="col-lg-4 padding-0">
              <p className='text-white'>86 G 1 SCHEM 8 GANDHIPATH, VAISHALI NAGAR , JAIPUR, Rajasthan, India - 302021.</p>
              <span className='help-testerika'><Link href="/contact">Click Here For Testerika Help ?</Link></span>
            </div>
            <div className="col-lg-3 padding-0 follow-social-media">
              <div>
              <p className='text-white'>Follow Us on :</p>
              <ul className='mt-2'>
                <li>
                  <a href="https://www.facebook.com/thetesterika/" target='_blank'>
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" height='12' width='12' fill='#6A7C92'>
                  <path d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z"/>
                </svg>
                </a>
                </li>
                <li>
                <a href="https://x.com/Testerika_" target='_blank'>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" height='12' width='12' fill='#6A7C92'>
                  <path d="M459.4 151.7c.3 4.5 .3 9.1 .3 13.6 0 138.7-105.6 298.6-298.6 298.6-59.5 0-114.7-17.2-161.1-47.1 8.4 1 16.6 1.3 25.3 1.3 49.1 0 94.2-16.6 130.3-44.8-46.1-1-84.8-31.2-98.1-72.8 6.5 1 13 1.6 19.8 1.6 9.4 0 18.8-1.3 27.6-3.6-48.1-9.7-84.1-52-84.1-103v-1.3c14 7.8 30.2 12.7 47.4 13.3-28.3-18.8-46.8-51-46.8-87.4 0-19.5 5.2-37.4 14.3-53 51.7 63.7 129.3 105.3 216.4 109.8-1.6-7.8-2.6-15.9-2.6-24 0-57.8 46.8-104.9 104.9-104.9 30.2 0 57.5 12.7 76.7 33.1 23.7-4.5 46.5-13.3 66.6-25.3-7.8 24.4-24.4 44.8-46.1 57.8 21.1-2.3 41.6-8.1 60.4-16.2-14.3 20.8-32.2 39.3-52.6 54.3z"/>
                  </svg>
                  </a>
                </li>
                <li>
                <a href="https://www.instagram.com/thetesterika/" target='_blank'>
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" height='12' width='12' fill='#6A7C92'>
                 <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"/>
                 </svg>
                 </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/testerika_/">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" height='12' width='12' fill='#6A7C92'>
                  <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/>
                  </svg>
                  </a>
                </li>
              </ul>
            </div>
            </div>
          </div>
        </div>
      </div>
      <div className="copy-right-testerika section-spacing">
        <div className="width-container">
         <div className="row flex-center-between">
          <div className="col-lg-4 col-md-12 copy-right-text padding-0">
            <p>All Rights Reserved by Testerika.com</p>
          </div>
          <div className="col-lg-7 col-md-12 copy-right-text-end padding-0">
            <p> <span> <Link className='text-white' href="/privacy-policy">Privacy policy</Link></span> | <span><Link className='text-white'  href="/terms-of-service">Terms & Condition</Link></span> | <span><Link className='text-white' href="/refund-cancellation">Refund & cancellation</Link></span> | <span><Link className='text-white'  href="/acceptable-use-policy">User Policy</Link></span></p>
          </div>
         </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
