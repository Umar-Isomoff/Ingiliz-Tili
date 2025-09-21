import './Header.css'

export default function Kurslar() {
    return(
        <section className='kurslari'>
            <h1>Kurslar</h1>
            <div className="kurslar">
                <div className="kurs">
                 <h2>Starter</h2>
                 <p>🔹 Ingiliz tili bilan endi tanishadi. <br />🔹 Alfibo, oddiy so'zlar va iboralar. <br />🔹 O'ini tanishtirish, salomlashish.</p>
                 <div className="times">
                    <u><i style={{color: 'orange', fontSize: '25px'}} class="fa-solid fa-calendar"></i>Du-Ju</u>
                    <u><i style={{color: 'orange', fontSize: '25px'}} class="fa-solid fa-clock"></i>10:30</u>
                    <u><i style={{color: 'orange', fontSize: '25px'}} class="fa-solid fa-graduation-cap"></i>20+</u>
                 </div>
                </div>
                <div className="kurs">
                 <h2>Mover.</h2>
                 <p>🔹 Oddiy jumlalarni tushunadi. <br />🔹 Kundalik hayot haqida gapiradi. <br />🔹 Rasm va so'zlarni boglaydi.</p>
                 <div className="times">
                    <u><i style={{color: 'orange', fontSize: '25px'}} class="fa-solid fa-calendar"></i>Du-Ju</u>
                    <u><i style={{color: 'orange', fontSize: '25px'}} class="fa-solid fa-clock"></i>2:00</u>
                    <u><i style={{color: 'orange', fontSize: '25px'}} class="fa-solid fa-graduation-cap"></i>25+</u>
                 </div>
                </div>
                <div className="kurs">
                 <h2>Flyers</h2>
                 <p>🔹 Oddiy matnlarni o'qiydi. <br />🔹 Qisqa hikoyalar tuzadi. <br />🔹 Kundalik vaziyatlarda muloqot.</p>
                 <div className="times">
                    <u><i style={{color: 'orange', fontSize: '25px'}} class="fa-solid fa-calendar"></i>Du-Ju</u>
                    <u><i style={{color: 'orange', fontSize: '25px'}} class="fa-solid fa-clock"></i>16:30</u>
                    <u><i style={{color: 'orange', fontSize: '25px'}} class="fa-solid fa-graduation-cap"></i>15+</u>
                 </div>
                </div>
            </div>
            <div className="kurslar">
                <div className="kurs">
                 <h2>Pre-Intermediarte</h2>
                 <p>🔹 fikrini sodda  ifodalaydi. <br />🔹 O‘tgan, hozirgi va kelasi zamon. <br />🔹 Qisqa suhbatlarni olib boradi.</p>
                 <div className="times">
                    <u><i style={{color: 'orange', fontSize: '25px'}} class="fa-solid fa-calendar"></i>Du-Ju</u>
                    <u><i style={{color: 'orange', fontSize: '25px'}} class="fa-solid fa-clock"></i>10:30</u>
                    <u><i style={{color: 'orange', fontSize: '25px'}} class="fa-solid fa-graduation-cap"></i>20+</u>
                 </div>
                </div>
                <div className="kurs">
                 <h2>Intermediate</h2>
                 <p>🔹 Murakkabroq jumlalar. <br />🔹 O‘qilgan matnni tushunadi. <br />🔹 Kundalik va o‘quv mavzular..</p>
                 <div className="times">
                    <u><i style={{color: 'orange', fontSize: '25px'}} class="fa-solid fa-calendar"></i>Du-Ju</u>
                    <u><i style={{color: 'orange', fontSize: '25px'}} class="fa-solid fa-clock"></i>2:00</u>
                    <u><i style={{color: 'orange', fontSize: '25px'}} class="fa-solid fa-graduation-cap"></i>25+</u>
                 </div>
                </div>
                <div className="kurs">
                 <h2>Upper-Intermediate</h2>
                 <p>🔹Erkin muloqot qiladi. <br />🔹 Murakkab matn va maqolalar. <br />🔹 Fikrini ravon va aniq ifodalaydi.</p>
                 <div className="times">
                    <u><i style={{color: 'orange', fontSize: '25px'}} class="fa-solid fa-calendar"></i>Du-Ju</u>
                    <u><i style={{color: 'orange', fontSize: '25px'}} class="fa-solid fa-clock"></i>16:30</u>
                    <u><i style={{color: 'orange', fontSize: '25px'}} class="fa-solid fa-graduation-cap"></i>15+</u>
                 </div>
                </div>
            </div>
        </section>
    )
}