import { roster, submitRent } from '../lib/routes/dadLiteRoutes.js'

export default async function handler(req,res) {
  res.setHeader('Cache-Control','private, no-store')
  if (req.method!=='POST') { res.setHeader('Allow','POST'); return res.status(405).json({error:'Method not allowed'}) }
  try {
    const action=req.body?.action || 'roster'
    if (action==='submit-rent') return await submitRent(req,res)
    if (action==='roster') return await roster(req,res)
    return res.status(400).json({error:'Unknown Lite action'})
  } catch(err) {
    const status=err.statusCode||500
    if(status>=500) console.error('Dad Lite request failed:',err?.code||err?.name)
    return res.status(status).json({error:status>=500?'Unable to complete the rent request. Please retry.':err.message,code:status===401?'UNAUTHENTICATED':status===403?'FORBIDDEN':'DAD_LITE_FAILED'})
  }
}
