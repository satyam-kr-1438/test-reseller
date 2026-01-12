import React, { useEffect, useState } from 'react'
import { getAuthenticatedUserData, removeAuthenticationDataHandleLogout, setAuthenticationData } from 'hooks/localStorageInfo';
import { SuccessMessage } from 'components/dashboardComponent/common/messageToast/AlertMessageToast';
import { useRouter } from 'next/router';
import { getAllResellerCoupons, getAllSalesUsingResellerId } from 'components/request/request';

const Home = () => {
  const Router = useRouter()
  const [loading, setLoading] = useState(true)
  const [coupons, setCoupons] = useState<any[]>([])
  const [salesData, setSalesData] = useState<any[]>([])
  const getAllResellerCouponDetails = async () => {
    try {
      const { data } = await getAllResellerCoupons(getAuthenticatedUserData()?.id)
      console.log(data, ">>>>>>>>>>>>>")
      if (data?.success) {
        setCoupons(data?.data)
        setTimeout(() => {
          setLoading(false)
        }, 1000)
      } else {
        setCoupons([])
        setTimeout(() => {
          setLoading(false)
        }, 1000)
      }
    } catch (err) {
      setCoupons([])
      setTimeout(() => {
        setLoading(false)
      }, 1000)
    }
  }


  const getAllSalesUsingResellerIdDetails = async () => {
    try {
      const { data } = await getAllSalesUsingResellerId(getAuthenticatedUserData()?.id)
      if (data?.success) {
        setSalesData(data?.data)
      } else {
        setSalesData([])
      }
    } catch (err) {
      setSalesData([])
    }
  }

  useEffect(() => {
    getAllResellerCouponDetails()
    getAllSalesUsingResellerIdDetails()
  }, [])
  return (
    <div>
      <div className='reseller-top'>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="reseller-top-bar">
                <div className='logo'>
                  <img src="/img/websiteimage/testerika-logo.png" className="mx-auto" style={{ cursor: "pointer" }} alt="Testerika-slider" onClick={() => {
                    Router.push("/dashboard/home")
                  }} />
                </div>
                <div className='logo'>
                  <div className="socialmedia-link-testerika-pre-header">
                    <nav className="nav social social-muted white-icons text-end colored-iconssss">
                      <a href="https://x.com/Testerika_" target="_blank"><i className="uil uil-twitter text-white"></i></a>
                      <a href="https://www.facebook.com/thetesterika" target="_blank"><i className="uil uil-facebook-f"></i></a>
                      <a href="https://www.instagram.com/thetesterika" target="_blank"><i className="uil uil-instagram"></i></a>
                      <a href="https://www.youtube.com/@testerika" target="_blank"><i className="uil uil-youtube"></i></a>
                    </nav>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='reselller-main'>
        <div className="width-container">
          <div className="row border-radius-reseller">
            <div className="col-lg-2">
              <div className="reseller-profile">
                <img src={getAuthenticatedUserData()?.profile_image ? getAuthenticatedUserData()?.profile_image : "https://cdn-icons-png.flaticon.com/512/149/149071.png"} alt="img" />
              </div>
            </div>
            <div className="col-lg-9 d-flex justify-content-between">
              <div className="profile-name">
                <h4>{getAuthenticatedUserData()?.firstname + " " + getAuthenticatedUserData()?.lastname}</h4>
                <p className="theme-color">Welcome to Testerika Re-seller</p>
                <button onClick={()=>{
                  Router.push("/dashboard/profile")
                }}>Edit Profile</button>
                
              </div>
              <div className='custom-profile-space'>
                <div className="re-seller-info">
                  <div className="d-flex align-items-center">
                    <div>
                      <svg version="1.1" id="Capa_1" height='18' fill='#60a37e' width='18' xmlns="http://www.w3.org/2000/svg" x="0px" y="0px"
                        viewBox="0 0 512 512">
                        <g>
                          <g>
                            <path d="M467,76H45C20.137,76,0,96.262,0,121v270c0,24.885,20.285,45,45,45h422c24.655,0,45-20.03,45-45V121
			C512,96.306,491.943,76,467,76z M460.698,106c-9.194,9.145-167.415,166.533-172.878,171.967c-8.5,8.5-19.8,13.18-31.82,13.18
			s-23.32-4.681-31.848-13.208C220.478,274.284,64.003,118.634,51.302,106H460.698z M30,384.894V127.125L159.638,256.08L30,384.894z
			 M51.321,406l129.587-128.763l22.059,21.943c14.166,14.166,33,21.967,53.033,21.967c20.033,0,38.867-7.801,53.005-21.939
			l22.087-21.971L460.679,406H51.321z M482,384.894L352.362,256.08L482,127.125V384.894z"/>
                          </g>
                        </g>
                        <g>
                        </g>
                        <g>
                        </g>
                        <g>
                        </g>
                        <g>
                        </g>
                        <g>
                        </g>
                        <g>
                        </g>
                        <g>
                        </g>
                        <g>
                        </g>
                        <g>
                        </g>
                        <g>
                        </g>
                        <g>
                        </g>
                        <g>
                        </g>
                        <g>
                        </g>
                        <g>
                        </g>
                        <g>
                        </g>
                      </svg>

                    </div>
                    <div>
                      <p className="ms-2 light-colored">Email: </p>
                    </div>
                  </div>
                  <div className="ms-2">
                    <p className="content-dark"> {getAuthenticatedUserData()?.email ? getAuthenticatedUserData()?.email : "--"}</p>
                  </div>
                </div>
                <div className="re-seller-info mt-1">
                  <div className="d-flex  align-items-center">
                    <div>
                      <svg id="Layer_3" height="18" fill='#60a37e' viewBox="0 0 32 32" width="18" xmlns="http://www.w3.org/2000/svg" data-name="Layer 3"><path d="m30.035 22.6c-.082-.065-6.035-4.356-7.669-4.048-.78.138-1.226.67-2.121 1.735-.144.172-.49.584-.759.877a12.517 12.517 0 0 1 -1.651-.672 13.7 13.7 0 0 1 -6.321-6.321 12.458 12.458 0 0 1 -.672-1.651c.294-.27.706-.616.882-.764 1.06-.89 1.593-1.336 1.731-2.118.283-1.62-4.005-7.614-4.05-7.668a2.289 2.289 0 0 0 -1.705-.97c-1.738 0-6.7 6.437-6.7 7.521 0 .063.091 6.467 7.988 14.5 8.025 7.888 14.428 7.979 14.491 7.979 1.085 0 7.521-4.962 7.521-6.7a2.283 2.283 0 0 0 -.965-1.7z" /></svg>
                    </div>
                    <div>
                      <p className="ms-2 light-colored">Phone: </p>
                    </div>
                  </div>
                  <div className="ms-2">
                    <p className="content-dark"> {getAuthenticatedUserData()?.phone}</p>
                  </div>
                </div>
              </div>


              <div className='custom-profile-space'>
                <div className="re-seller-info bg-dark p-3 theme-bgsss align-items-center">
                  <div>
                    <p className="content-dark" style={{ cursor: "pointer" }} onClick={() => {
                      const data = removeAuthenticationDataHandleLogout()
                      if (data) {
                        SuccessMessage("User Logout Successfully")
                        Router.push("/")
                      }
                    }}>LOGOUT</p>
                  </div>
                  <div className="ms-2">
                    <svg height="20" viewBox="0 0 512.016 512" width="20" fill='#fff' xmlns="http://www.w3.org/2000/svg"><path d="m496 240.007812h-202.667969c-8.832031 0-16-7.167968-16-16 0-8.832031 7.167969-16 16-16h202.667969c8.832031 0 16 7.167969 16 16 0 8.832032-7.167969 16-16 16zm0 0" /><path d="m416 320.007812c-4.097656 0-8.191406-1.558593-11.308594-4.691406-6.25-6.253906-6.25-16.386718 0-22.636718l68.695313-68.691407-68.695313-68.695312c-6.25-6.25-6.25-16.382813 0-22.632813 6.253906-6.253906 16.386719-6.253906 22.636719 0l80 80c6.25 6.25 6.25 16.382813 0 22.632813l-80 80c-3.136719 3.15625-7.230469 4.714843-11.328125 4.714843zm0 0" /><path d="m170.667969 512.007812c-4.566407 0-8.898438-.640624-13.226563-1.984374l-128.386718-42.773438c-17.46875-6.101562-29.054688-22.378906-29.054688-40.574219v-384c0-23.53125 19.136719-42.6679685 42.667969-42.6679685 4.5625 0 8.894531.6406255 13.226562 1.9843755l128.382813 42.773437c17.472656 6.101563 29.054687 22.378906 29.054687 40.574219v384c0 23.53125-19.132812 42.667968-42.664062 42.667968zm-128-480c-5.867188 0-10.667969 4.800782-10.667969 10.667969v384c0 4.542969 3.050781 8.765625 7.402344 10.28125l127.785156 42.582031c.917969.296876 2.113281.46875 3.480469.46875 5.867187 0 10.664062-4.800781 10.664062-10.667968v-384c0-4.542969-3.050781-8.765625-7.402343-10.28125l-127.785157-42.582032c-.917969-.296874-2.113281-.46875-3.476562-.46875zm0 0" /><path d="m325.332031 170.675781c-8.832031 0-16-7.167969-16-16v-96c0-14.699219-11.964843-26.667969-26.664062-26.667969h-240c-8.832031 0-16-7.167968-16-16 0-8.832031 7.167969-15.9999995 16-15.9999995h240c32.363281 0 58.664062 26.3046875 58.664062 58.6679685v96c0 8.832031-7.167969 16-16 16zm0 0" /><path d="m282.667969 448.007812h-85.335938c-8.832031 0-16-7.167968-16-16 0-8.832031 7.167969-16 16-16h85.335938c14.699219 0 26.664062-11.96875 26.664062-26.667968v-96c0-8.832032 7.167969-16 16-16s16 7.167968 16 16v96c0 32.363281-26.300781 58.667968-58.664062 58.667968zm0 0" /></svg>
                  </div>
                </div>
              </div>

            </div>
          </div>

          <div className="col-lg-12 my-4 gy-3 d-flex justify-content-start align-items-center">
            <div className="col-lg-3 mx-auto text-center" style={{ boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px", borderRadius: "10px", padding: "30px 5px" }}>
              <h4>Total Earning</h4>
              <h6 className='text-primary'>{salesData?.map((item: any) => Number(item?.amount))?.reduce((a, b) => a + b, 0)}</h6>
            </div>
            <div className="col-lg-3 mx-auto text-center" style={{ boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px", borderRadius: "10px", padding: "30px 5px" }}>
              <h4>Amount Received</h4>
              <h6 className='text-primary'>{salesData?.map((item: any) => item?.status == 1 ? Number(item?.amount) : 0)?.reduce((a, b) => a + b, 0)}</h6>
            </div>
            <div className="col-lg-3 mx-auto text-center" style={{ boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px", borderRadius: "10px", padding: "30px 5px" }}>
              <h4>Amount Pending</h4>
              <h6 className='text-primary'>{salesData?.map((item: any) => item?.status == 0 ? Number(item?.amount) : 0)?.reduce((a, b) => a + b, 0)}</h6>
            </div>
          </div>


          <div className="row p-0 mt-10">
            <div className="col-lg-12">
              <div className="coupons-tables">
                <div className='flowingsss h-100' >
                  <h4 className='my-2'>Reseller Coupons:</h4>
                  {loading ? <p>Loading...</p> : coupons?.length > 0 ? <table className='pt-10 pb-10'>
                    <tr className="theme-bg">
                      <th>Coupon Name</th>
                      <th>Coupon Code</th>
                      <th>Reseller Name</th>
                      <th>Payable Amount Per Sale</th>
                      <th>Actions</th>
                    </tr>


                    {
                      coupons?.length > 0 && coupons?.map((data: any, index: number) => {
                        return <tr key={index}>
                          <td>{data?.coupon_name}</td>
                          <td>{data?.coupon_code}</td>
                          <td>{getAuthenticatedUserData()?.firstname + " " + getAuthenticatedUserData()?.lastname}</td>
                          <td>{data?.reseller_payable_amount ? data?.reseller_payable_amount : "0"} INR</td>
                          <td><button className='btn btn-primary btn-sm' onClick={() => {
                            Router.push(`/dashboard/sales/${data?.id}`)
                          }}>View Sales</button></td>
                          {/* 
                        <div className="dropdown">
                          <button className="light-bgs dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
  
                            <svg fill="none" height="20" viewBox="0 0 24 25" width="20" xmlns="http://www.w3.org/2000/svg"><g fill="rgb(0,0,0)"><path d="m12 11.35c-.88 0-1.6.72-1.6 1.6s.72 1.6 1.6 1.6 1.6-.72 1.6-1.6-.72-1.6-1.6-1.6z" /><path d="m12 17.75c-.88 0-1.6.72-1.6 1.6s.72 1.6 1.6 1.6 1.6-.72 1.6-1.6-.72-1.6-1.6-1.6z" /><path d="m12 8.14999c.88 0 1.6-.72 1.6-1.6s-.72-1.59998-1.6-1.59998-1.6.71998-1.6 1.59998.72 1.6 1.6 1.6z" /></g></svg>
                          </button>
                          <ul className="dropdown-menu">
                            <li><a className="dropdown-item" href="#">View </a></li>
                            <li><a className="dropdown-item" href="#">Another action</a></li>
                            <li><a className="dropdown-item" href="#">Something else here</a></li>
                          </ul>
                        </div> */}
                        </tr>
                      })
                    }


                  </table> : <p className='text-dark my-4 text-center mx-auto'>No coupons found</p>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home