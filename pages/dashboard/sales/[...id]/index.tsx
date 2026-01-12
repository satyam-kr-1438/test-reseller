import React, { useEffect, useState } from 'react'
import { getAuthenticatedUserData, removeAuthenticationDataHandleLogout, setAuthenticationData } from 'hooks/localStorageInfo';
import { SuccessMessage } from 'components/dashboardComponent/common/messageToast/AlertMessageToast';
import { useRouter } from 'next/router';
import { getAllResellerCouponsSales, getAllUserDetailUsingUserIds, getAllSalesDetails } from 'components/request/request';

const Sales = () => {
  const Router: any = useRouter()
  const [loading, setLoading] = useState(true)
  const [sales, setSales] = useState<any[]>([])
  const [users, setUsers] = useState<any[]>([])
  const [coupons, setCoupons] = useState<any>({})
  const [salesData, setSalesData] = useState<any[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPage, setTotalPage] = useState(1)
  console.log(Router)
  const getAllResellerCouponDetails = async (id: any) => {
    try {
      const { data } = await getAllResellerCouponsSales(Number(id), getAuthenticatedUserData()?.id, `page=${currentPage}&items_per_page=20`)
      if (data?.data) {
        let totalPagesforPagination = Math.ceil((data?.payload?.pagination?.total) / 20)
        if (totalPagesforPagination) {
          setTotalPage(totalPagesforPagination)
        }
        setSales(data?.data)
        setCoupons(data?.coupons)
        let userIds = data?.data?.map((item: any) => item?.user_id)
        let salesIds = data?.data?.map((item: any) => item?.sales_id)
        const salesData = await getAllSalesDetails(salesIds)
        const userData = await getAllUserDetailUsingUserIds(userIds)
        setUsers(userData?.data?.data)
        setSalesData(salesData?.data?.data)
        setTimeout(() => {
          setLoading(false)
        }, 1000)
      } else {
        setSales([])
        setUsers([])
        setTotalPage(1)
        setCurrentPage(1)  
        setSalesData([])
        setCoupons(undefined)
        setTimeout(() => {
          setLoading(false)
        }, 1000)
      }
    } catch (err) {
      setSales([])
      setUsers([])
      setTotalPage(1)
      setCurrentPage(1)
      setSalesData([])
      setCoupons(undefined)
      setTimeout(() => {
        setLoading(false)
      }, 1000)
    }
  }

  useEffect(() => {
    if (Router && Router?.query?.id[0]) {
      getAllResellerCouponDetails(Router?.query?.id[0])
    }
  }, [Router, currentPage])
  return (
    <div>
      <div className='reseller-top'>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="reseller-top-bar">
                <div className='logo'>
                  <img src="/img/websiteimage/testerika-logo.png" className="mx-auto" alt="Testerika-slider" style={{ cursor: "pointer" }} onClick={() => {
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

      <div className='mt-2'>
        <div className="width-container">
          <div className="row p-0 mt-0">
            <div className="col-lg-12 my-4 gy-3 d-flex justify-content-start align-items-center">
              <div className="col-lg-3 mx-auto text-center" style={{ boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px", borderRadius: "10px", padding: "30px 5px" }}>
                <h4>Total Earning</h4>
                <h6 className='text-primary'>{sales?.map((item: any) => Number(item?.amount))?.reduce((a, b) => a + b, 0)}</h6>
              </div>
              <div className="col-lg-3 mx-auto text-center" style={{ boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px", borderRadius: "10px", padding: "30px 5px" }}>
                <h4>Amount Received</h4>
                <h6 className='text-primary'>{sales?.map((item: any) => item?.status == 1 ? Number(item?.amount) : 0)?.reduce((a, b) => a + b, 0)}</h6>
              </div>
              <div className="col-lg-3 mx-auto text-center" style={{ boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px", borderRadius: "10px", padding: "30px 5px" }}>
                <h4>Amount Pending</h4>
                <h6 className='text-primary'>{sales?.map((item: any) => item?.status == 0 ? Number(item?.amount) : 0)?.reduce((a, b) => a + b, 0)}</h6>
              </div>
            </div>
            <div className="col-lg-12">
              <div className="coupons-tables">
                <div className='flowingsss h-100' >
                  <h4 className='my-2'>Reseller Coupon Sales:</h4>
                  {loading ? <p>Loading...</p> : sales?.length > 0 ? <table className='pt-10 pb-10'>
                    <tr className="theme-bg">
                      <th>Coupon Name</th>
                      <th>Coupon Code</th>
                      <th>User Name</th>
                      <th>Transaction ID</th>
                      <th>Payment Method</th>
                      <th>Payable Amount (User)</th>
                      <th>Buy Date</th>
                      <th>Expiry Date</th>
                      <th>Payable Amount (Reseller)</th>
                      <th>Reseller payment Status</th>
                      {/* <th>Actions</th> */}
                    </tr>


                    {
                      sales?.length > 0 && sales?.map((data: any, index: number) => {
                        return <tr key={index}>
                          <td>{coupons?.coupon_name}</td>
                          <td>{coupons?.coupon_code}</td>
                          <td>{users?.find((item: any) => item?.id == data?.user_id)?.firstname + " " + users?.find((item: any) => item?.id == data?.user_id)?.lastname}</td>
                          <td>{salesData?.find((item: any) => item?.id == data?.sales_id)?.transactionid}</td>
                          <td>{salesData?.find((item: any) => item?.id == data?.sales_id)?.payment_method}</td>
                          <td>{salesData?.find((item: any) => item?.id == data?.sales_id)?.amount} INR</td>
                          <td >{String(new Date(salesData?.find((item: any) => item?.id == data?.sales_id)?.buydate).getDate() + "-" + new Date(salesData?.find((item: any) => item?.id == data?.sales_id)?.buydate).toLocaleString('default', { month: 'long' }) + "-" + new Date(salesData?.find((item: any) => item?.id == data?.sales_id)?.buydate).getFullYear())}</td>
                          <td >{String(new Date(salesData?.find((item: any) => item?.id == data?.sales_id)?.expirydate).getDate() + "-" + new Date(salesData?.find((item: any) => item?.id == data?.sales_id)?.expirydate).toLocaleString('default', { month: 'long' }) + "-" + new Date(salesData?.find((item: any) => item?.id == data?.sales_id)?.expirydate).getFullYear())}</td>
                          <td>{data?.amount} INR</td>
                          <td>{data?.status == 0 ? "Pending" : "Success"} </td>
                        </tr>
                      })
                    }
                  </table> : <p className='text-dark my-4 text-center mx-auto'>No sales found</p>}
                </div>
              </div>

              {sales?.length>0 && <div className='my-4 mx-auto text-center'>
                <nav aria-label="Page navigation example my-2">
                  <ul className="pagination">
                    <li className="page-item">
                      <span className="page-link" style={{ cursor: "pointer" }} aria-label="Previous" onClick={() => {
                        if (currentPage > 1) {
                          setCurrentPage((pre: any) => pre - 1)
                        }
                      }}>
                        <span aria-hidden="true">&laquo;</span>
                      </span>
                    </li>
                    <li className="page-item"><a className="page-link" href="#">{currentPage}/{totalPage}</a></li>

                    <li className="page-item">
                      <span className="page-link" style={{ cursor: "pointer" }} aria-label="Next" onClick={() => {
                        if (currentPage < totalPage) {
                          setCurrentPage((pre: any) => pre + 1)
                        }
                      }}>
                        <span aria-hidden="true">&raquo;</span>
                      </span>
                    </li>
                  </ul>
                </nav>

              </div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sales