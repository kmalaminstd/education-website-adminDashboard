import { useContext } from "react";
import { useState, createContext, useEffect } from "react";
import toast from "react-hot-toast";
import { EnrollmentContext } from "./Enrollment.context";

export const PaymentContext = createContext();

export const PaymentProvider = ({ children }) => {
  
  const { getAllEnrollments } = useContext(EnrollmentContext)
  
  const [allPayments, setAllPayments] = useState([]);
  const [allPaymentsPagination, setAllPaymentsPagination] = useState(null);
  const [userPaymentDetails, setUserPaymentDetails] = useState(null);
  const [ userPaymentHistory , setUserPaymentHistory] = useState([])

  const baseUri = "http://localhost:5111/admin";

  const adminLocalData = JSON.parse(localStorage.getItem("ed_admin_user"));
  const token = adminLocalData?.token ? adminLocalData.token : null;

  const getAllPaymentList = async (page = 1) => {
    try {
      const res = await fetch(`${baseUri}/all-payments?page=${page}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      // console.log(data.result);
      setAllPayments(data.result);
      setAllPaymentsPagination(data.pagination);
      getAllEnrollments()
    } catch (err) {
      console.log(err);
    }
  };

  const paymentDetails = async (payment_id, user_id, course_id) => {
    console.log(payment_id, user_id, course_id);
    try {
      const res = await fetch(
        `${baseUri}/payment-details/${payment_id}/${user_id}/${course_id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );
      const data = await res.json();
      // console.log(data)
      setUserPaymentDetails(data.result);
    } catch (err) {
      console.log(err);
    }
  };
  
  // user's payment history
  const userPaymentHistoryById = async (user_id) => {
    try{
      
      const res = await fetch(`${baseUri}/payment-list/${user_id}`, {
        method: 'GET',
        headers: {
          'Content-Type' : 'application/json',
          'Authorization' : `Bearer ${token}`
        }
      })
      const data = await res.json()
      
      // console.log(data)
      setUserPaymentHistory(data.result)
    }catch(err){
      console.log(err)
      toast.err('Payment data not getting')
    }
  }

  const changePaymentStatus = async (
    payment_status,
    payment_id,
    course_id,
    user_id,
  ) => {
    if (!payment_status) {
      toast.error("Invalid status");
    }

    try {
      const res = await fetch(
        `${baseUri}/change-payment-status/${payment_id}/${user_id}/${course_id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ payment_status }),
        },
      );
      const data = await res.json();
      toast.success(data.message);
      paymentDetails(payment_id, user_id, course_id);
      getAllPaymentList();
    } catch (err) {
      console.log(err);
      toast.error("Api error");
    }
  };
  
  const downloadExcel = async () => {
    try{
      const res = await fetch(`${baseUri}/download-payment-list`, {
        headers: {
          'Authorization' : `Bearer ${token}`
        }
      })
      
      if(!res.ok) throw new Error('Download failed')
      
      const blob = await res.blob()
      const url = window.URL.createObjectURL(blob)
      
      const a = document.createElement("a");
          a.href = url;
          a.download = "payments.xlsx";
          document.body.appendChild(a);
          a.click();
      
          a.remove();
          window.URL.revokeObjectURL(url);
      // console.log(res)
    }catch(err){
      console.log(err)
    }
  }

  useEffect(() => {
    getAllPaymentList();
  }, []);

  const value = {
    allPayments,
    allPaymentsPagination,
    paymentDetails,
    userPaymentDetails,
    changePaymentStatus,
    userPaymentHistoryById,
    userPaymentHistory,
    downloadExcel
  };

  return (
    <PaymentContext.Provider value={value}>
      {children}
    </PaymentContext.Provider>
  );
};
