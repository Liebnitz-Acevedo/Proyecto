import React from 'react'
import {
    CButton,
    CCol,
    CContainer,
    CFormInput,
    CInputGroup,
    CInputGroupText,
    CRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilMagnifyingGlass, cilSearch } from '@coreui/icons'
import './not_found.scss'

const Not_found = () => {
    return (
        <div className="bg-white d-flex flex-row align-items-center not-found-custom">
            <CContainer>
                <CRow className="justify-content-center">
                    <CCol md={6}>
                        <div className="clearfix">
                            {/* <h1 className="float-start display-3 me-4"><CIcon icon={cilSearch} size="xxl"/></h1>  */}
                            <h4 className="pt-3" style={{fontWeight: '700'}}>OOPS! NO RESULTS.</h4>
                            <p className="text-medium-emphasis float-start">
                                The reference you are looking for was not found. 
                            </p>
                        </div>
                    </CCol>
                </CRow>
            </CContainer>
        </div>
    )
}

export default Not_found
