import React from 'react'
import axios from 'axios'
import { useState, useEffect } from 'react'


const JobCarrd = ({ title, subtitle, author_name}) => {
 
  return (
    <div style={{ margin: '20px' }}>
      <div className="card " style={{ width: '18rem' }}>
        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          <p className="card-text">{subtitle}</p>
          <p className="card-text"><strong>Author:</strong> {author_name}</p>
          <a href="#" className="btn btn-primary">Add to favourite</a>
        </div>
      </div>
    </div>
  )
}

export default JobCarrd
