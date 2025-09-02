import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from "react-router-dom";
import CIcon from '@coreui/icons-react';
import * as icon from '@coreui/icons';
import { cilLevelUp } from '@coreui/icons';
import '../scss/_components.scss'

const AppBackButton = () => {

    let navigate = useNavigate();
    useEffect(() => {
    }, []);


    return (
        <>
            <button onClick={() => navigate(-1)} className='back-btn'>  <CIcon icon={icon.cilLevelUp} size="xl" />BACK</button>
        </>
    )
}

export default AppBackButton