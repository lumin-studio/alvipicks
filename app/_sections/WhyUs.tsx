import Image from 'next/image';
import deliveryTruck from '@/public/images/delivery-truck.svg';

export default function WhyUs() {
    return (
        <section className='flex flex-col md:flex-row w-full justify-between gap-16'>
            <Image src={deliveryTruck} className='w-full md:w-[50%] md:max-w-[600px]' alt='' />
            <div className='text-center flex flex-col items-center md:items-start gap-10'>
                <h2 className='text-3xl md:text-5xl font-bold text-center lg:text-left'>Why Choose Alvipicks?</h2>
                <div className='flex flex-col gap-8 justify-center w-fit md:w-auto items-center md:items-start'>
                    <div className='flex items-start md:items-center gap-3'>
                        <Image src='/icons/flash.png' alt='' className='w-[30px] md:w-[36px]' width={36} height={36} />
                        <p>Lightning quick service</p>
                    </div>
                    <div className='flex items-start md:items-center gap-3'>
                        <Image
                            src='/icons/discount.png'
                            alt=''
                            className='w-[30px] md:w-[36px]'
                            width={36}
                            height={36}
                        />
                        <p>Best value - cheap but high quality! </p>
                    </div>
                    <div className='flex items-start md:items-center gap-3'>
                        <Image src='/icons/phone.png' alt='' className='w-[30px] md:w-[36px]' width={36} height={36} />
                        <p>Always available for a call</p>
                    </div>
                    <div className='flex items-start md:items-center gap-3'>
                        <Image
                            src='/icons/guarantee.png'
                            alt=''
                            className='w-[30px] md:w-[36px]'
                            width={36}
                            height={36}
                        />
                        <p>Quality customer service</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
