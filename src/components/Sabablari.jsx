import oxford from '../assets/oxford.png'
import teacher from '../assets/teacher.png'
import qualification from '../assets/qualification.png'
import './Header.css'
export default function Sabablar() {
    return(
        <section className='sabablar'>
            <h1>Nega Aynan Teacher Yorqin?</h1>
            <div className="maincard">
                <img width={500} src={oxford} alt="" />
                <div className="text">
                    <h2>Sifatli ta'lim</h2>
                    <p>Buyerda siz xalqaro darajadagi <span>universitedlarda</span> o'qish uchun ta'lim olasiz. Chunki, top universitedlarga kirish uchun Ingiliz tilini bilishingiz kamlik qiladi va <span>Teacher Yorqin </span> xalqaro darajadagi mutaxassisdir. Sizga eng zamonaviy texnologiyalar asosida <span>professional</span> dars bera oladigan o'qituvchi.</p>
                </div>
            </div>
            <hr className='hr' />
             <div className="maincard">
                <img width={500} src={teacher} alt="" />
                <div className="text">
                    <h2>Alohida Yondashuv</h2>
                    <p>Teacher Yorqin <span>Har-Bir</span> o'quvchi uchun alohida yondashuvni qo'llaydi va shunda o'quvchida darsga bo'lgaan qiziqish <span>ortib </span>vazifalar yaxshiroq esda qoladi.</p>
                </div>
            </div>
            <hr className='hr' />
             <div className="maincard">
                <img width={500} src={qualification} alt="" />
                <div className="text">
                    <h2>Yetarlicha Malaka</h2>
                    <p>Teacher Yorqin <span>Cambridge</span> o'qituchisi lavozimini qo'lga kiritish uchun Xalqaro TKT ning Barcha Modullaridan Band 3 Sohibi bo'lgan. Hozirda 8 yillik tajribaga va oliy toifali ustoz hisoblanadi. </p>
                </div>
            </div>
        </section>
    )
}