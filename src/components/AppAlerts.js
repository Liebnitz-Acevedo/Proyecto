import React, { useState, useEffect, useRef } from 'react'
import { CAlert, CButton, CToast, CToastBody, CToastHeader, CToaster, CToastClose } from '@coreui/react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import '../scss/_components.scss'

const AppAlerts = (prop) => {
    const msg_alert = prop.msg
    const type_alert = prop.colr.current
    const [showToast, addShowToast] = useState(0)
    const toaster = useRef()

    useEffect(() => {
        notify()
    }, []);

    const notify = () => {
        if (type_alert === 'info') {
            toast.info(msg_alert.current)
        } else if (type_alert === 'success') {
            toast.success(msg_alert.current)
        } else if (type_alert === 'warning') {
            toast.warn(msg_alert.current)
        } else if (type_alert === 'error') {
            toast.error(msg_alert.current)
        }
    }

    return (
        <>
            {/* <CToaster ref={toaster} push={toast} placement="top-center" />
            <div>
                <button onClick={notify}>Notify!</button>
                <ToastContainer />
            </div> */}

            <div>
                <ToastContainer
                    position="top-right"
                    autoClose={3000}
                    hideProgressBar={false}
                    newestOnTop={false}
                    closeOnClick
                    rtl={false}
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                    theme="light"
                />
            </div>
        </>
    )
}

export default AppAlerts