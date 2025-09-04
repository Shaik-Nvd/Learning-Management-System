import React from 'react'
import Hostbar from './Hostbar';
import ApplicationManagement from './ApplicationManagement';
import AttendanceMarking from './AttendanceMarking';
import AttendanceMonitoring from './AttendanceMonitoring';

const HostDashboard = () => {
  return (
    <>
    {/* <h1 className='mt-10 mx-10' > Hiiii  </h1>
    <h1 className='mt-10 mx-10' > Hiiii  </h1>
    <h1 className='mt-10 mx-10' > Hiiii  </h1>

    <h1 className='mt-10 mx-10' > Hiiii  </h1>

    <h1 className='mt-10 mx-10' > Hiiii  </h1> */}


      {/* Other component content */}
      <ApplicationManagement />
      <AttendanceMarking/>  
    


    </>
  )
}

export default HostDashboard