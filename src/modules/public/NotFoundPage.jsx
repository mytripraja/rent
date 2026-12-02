import React from 'react'
import { useNavigate } from 'react-router-dom'
import AppStatusPage from '../shared/AppStatusPage'

export default function NotFoundPage({ inline = false }) {
  const navigate = useNavigate()
  const back = () => {
    if (window.history.state?.idx > 0) navigate(-1)
    else navigate('/', { replace: true })
  }
  return <AppStatusPage state="missing" inline={inline} onPrimary={() => navigate('/', { replace: true })} onSecondary={back} onBack={back} />
}
