import React from 'react'

function LoadinSpinner() {
  return (
    <div className='d-flex justify-content-center'>
        <div className='spinner-border text-primary' role='status'>
            <span>Loading...</span>
        </div>
    </div>
  )
}

export default React.memo(LoadinSpinner)