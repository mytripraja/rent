import handler from './dad-lite.js'
export default function legacy(req,res) {
  const adapted = Object.create(req)
  adapted.body = {...req.body,action:'submit-rent'}
  return handler(adapted,res)
}
