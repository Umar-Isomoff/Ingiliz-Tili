import myteacher from '../assets/myteacher.jpg'
import toifa from '../assets/toifa.png'
import multilevel from '../assets/Multilevel.png'
import tkt1 from '../assets/tkt1.png'
import tkt2 from '../assets/tkt2.png'
import tkt3 from '../assets/tkt3.png'
import './Header.css'
export default function Ustozim() {
    return(
        <>
        <section className='secustoz '>
            <h1 className='heading'>Bizning Ustoz</h1>
            <div className="ustozim">
                <img width={400} src={myteacher} alt="" />
                <div className="words">
                    <p style={{color: 'White'}}>Ustozim <b className='text-blue-500'>Yorqin Muxammadiyev</b> 1995-yilda tug‘ilgan. Hozirda u <b className='text-blue-500'>Samarqand viloyati, Urgut tumani 2-sonli umumta’lim maktabida</b> ingliz tili fanidan dars beradi. Ustozim o‘zining bilimdonligi, mehribonligi va o‘quvchilarga bo‘lgan mas’uliyati bilan ajralib turadi. 2025-yilda o‘tkazilgan attestatsiyada <b className='text-blue-500'>82 ball</b> to‘plab, <b className='text-blue-500'>Oliy toifa </b> malaka darajasiga sazovor bo‘lgan. Bugungi kunda u o‘quvchilarning nafaqat bilimini, balki hayotga bo‘lgan qarashlarini ham shakllantirishda katta hissa qo‘shmoqda.</p>
                </div>
            </div>
            <div className="sertificates">
                <div className='bitta'>
                    <img src={toifa} alt="" />
                    <img src={multilevel} alt="" />
                </div>
                <div className='bitta'>
                    <img src={tkt1} alt="" />
                    <img src={tkt2} alt="" />
                </div> 
                <img src={tkt3} alt="" />

                
          </div>
        </section>
        </>
    )
}