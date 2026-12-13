import { useEffect, useState } from 'react'
import axios from 'axios'

export default function AdminCountData() {
  const [count, setCount] = useState(0)
  useEffect(() => {
    let active = true
    axios.get('http://localhost:8000/tasks')
      .then(({ data }) => { if (active) setCount(data.length) })
      .catch(() => { if (active) setCount(0) })
    return () => { active = false }
  }, [])
  return <>{count}</>
}
