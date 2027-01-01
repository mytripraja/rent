import handler from './dad-lite.js'
export default function legacy(req,res) {
  const adapted = Object.create(req)
  adapted.body = {...req.body,action:'roster'}
  return handler(adapted,res)
}
