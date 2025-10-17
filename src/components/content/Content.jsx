import styled from "./content.module.css";
import cars from "./../../assets/images/carIcon.svg"
import fullParking from "./../../assets/images/fullpark.svg";
import emptyParking from "./../../assets/images/emptypark.svg";
import parking from "./../../assets/images/parking.svg";

function Content() {
    return (
        <div className={styled.spaceContent}>
            <div className={styled.cards}>
                <div className={styled.card1}>
                    <img src={emptyParking} alt="" />
                    <div>
                        <span>تعداد جای خالی : </span>
                        <span>4</span>
                    </div>
                </div>
                <div className={styled.card2}>
                    <img src={fullParking} alt="" />
                    <div>
                        <span>تعداد جای اشغال شده : </span>
                        <span>6</span>
                    </div>
                </div>
                <div className={styled.card3}>
                    <img src={cars} alt="" />
                    <div>
                        <span>تعداد خودرو ها : </span>
                        <span>6</span>
                    </div>
                </div>
                <div className={styled.card4}>
                    <img src={parking} alt="" />
                    <div>
                        <span>تعداد پارکینگ ها : </span>
                        <span>10</span>
                    </div>
                </div>
            </div>

            <div className={styled.freeId}>
                <h3 className={styled.mbh3}>آزاد کردن با آیدی</h3>
                <form action="">
                    <div className={styled.InputBox}>
                        <input type="text" placeholder="آیدی پارکینگ" />
                        <button>آزاد سازی</button>
                    </div>
                </form>
            </div>

            <div className={styled.tableCar}>
                <table>
                    <tr>
                        <th>جای پارک</th>
                        <th>وضعیت</th>
                        <th>زمان پارک</th>
                        <th>عملیات</th>
                    </tr>
                    <tr>
                        <td>1</td>
                        <td className={styled.colorUse}>اشغال شده</td>
                        <td>10:23</td>
                        <td>
                            <button>آزاد کن</button>
                        </td>
                    </tr>
                    <tr>
                        <td>2</td>
                        <td className={styled.colorPoor}>خالی</td>
                        <td>10:23</td>
                        <td>
                            <button>آزاد کن</button>
                        </td>
                    </tr>
                    <tr>
                        <td>3</td>
                        <td className={styled.colorUse}>اشغال شده</td>
                        <td>10:23</td>
                        <td>
                            <button>آزاد کن</button>
                        </td>
                    </tr>
                </table>
            </div>
        </div>
    )
}


export default Content;