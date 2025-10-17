import styled from "./navbar.module.css";

function Navbar() {
    return (
        <div className={styled.navbar}>
            <h1 className={styled.textNavber}>سامانه مدیریت پارکینگ</h1>
            <div className={styled.time}>
                <span>دوشنبه 22 مهر 1404 - </span>
                <span>10:12</span>
            </div>
        </div>
    )
}


export default Navbar;