import React from 'react'
import HeaderApp from './HeaderApp'
import ContentApp from './ContentApp'
import FooterApp from './FooterApp'
import { Container } from 'react-bootstrap'
export default function Layout() {
  return (
    
    <div className='mt-0'>
        <HeaderApp />
        <ContentApp />
        <FooterApp />
    </div>
    

  )
}
