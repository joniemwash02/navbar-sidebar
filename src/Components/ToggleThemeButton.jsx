import { Button } from 'antd'
import React from 'react'
import {HiOutlineSun, HiOutlineMoon} from 'react-icons/hi'
const ToggleThemeButton = ({darkTheme, tuggleTheme}) => {
  return (
    <div className='toggle-theme-btn'>
        <Button onClick={tuggleTheme}>
            {darkTheme ? <HiOutlineSun/> :<HiOutlineMoon/>}
        </Button>
    </div>
  )
}

export default ToggleThemeButton