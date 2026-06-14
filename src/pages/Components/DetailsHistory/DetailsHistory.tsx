import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBookingDetail } from '../../../hooks/useBookingDetail';
import BottomNavigation from '../../../components/BottomNavigation';

function DetailsHistory() {
    const navigate = useNavigate();
    const bookingId = parseInt(localStorage.getItem('bookingId') || '0');
    const { booking, isLoading, error } = useBookingDetail(bookingId || undefined);
    const [activeTab, setActiveTab] = useState('home');
    const [rating, setRating] = useState<number>(0);

    const purple = '#6738F5';

    const convertTo12HourFormat = (time: string): string => {
        const [hours, minutes] = time.split(':').map(Number);
        const period = hours >= 12 ? 'PM' : 'AM';
        const displayHours = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours;
        return `${displayHours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')} ${period}`;
    };

    if (isLoading) {
        return (
            <div className="w-full h-screen bg-black flex items-center justify-center">
                <div className="text-white text-center">
                    <p>Cargando detalles...</p>
                </div>
            </div>
        );
    }

    if (error || !booking) {
        return (
            <div className="w-full h-screen bg-black flex items-center justify-center">
                <div className="text-white text-center">
                    <p>{error || 'Error cargando los detalles'}</p>
                </div>
            </div>
        );
    }

    console.log('Booking payment_method:', booking.payment_method);

    const handleTabChange = (tab: string) => {
        setActiveTab(tab);

        if (tab === 'home') navigate('/home');
        if (tab === 'explore') navigate('/mapa');
    };

    return (
        <div className="w-full h-screen bg-black flex items-center justify-center">
            <div className="relative h-screen w-auto aspect-9/16 max-w-2xl overflow-hidden shadow-2xl bg-white flex flex-col">

                <div className="flex-1 overflow-y-auto px-7 pt-13 pb-12.5 bg-white">

                    <button
                        onClick={() => navigate('/home')}
                        className="w-8 h-8 rounded-full flex items-center justify-center mb-8"
                    >
                        <img
                            src="/images/iconos/Vector.png"
                            alt="Volver"
                            className="w-6.6 h-6.5 object-contain"
                        />
                    </button>

                    <div className="text-center mb-8">
                        <h1 className="text-[21px] font-extrabold text-black leading-tight">
                            Detalle de reserva
                        </h1>

                        <div className="mt-3 inline-flex items-center justify-center px-4 h-5.5 rounded-full bg-[#BFF3D5]">
                            <span className="text-[10px] font-bold text-[#079E5D]">
                                Completada
                            </span>
                        </div>

                        <p className="mt-4 text-[10px] text-black">
                            Reserva completada el {new Date(booking.appointment_date).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })} a las {convertTo12HourFormat(booking.appointment_time)}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-[#D7C8FF] bg-white shadow-[0_4px_8px_rgba(0,0,0,0.22)] px-4 py-4 mb-5">
                        <div className="flex gap-3 min-[390px]:gap-4 items-center">
                            <img
                                src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?q=80&w=400"
                                alt={booking.service?.name}
                                className="w-24 min-[390px]:w-28 h-26.25 min-[390px]:h-28 rounded-[11px] object-cover shrink-0 shadow-[0_3px_6px_rgba(0,0,0,0.20)]"
                            />

                            <div className="flex-1 min-w-0">
                                <h2 className="text-[15px] min-[390px]:text-[16px] font-extrabold text-black mb-3 leading-tight">
                                    {booking.service?.name}
                                </h2>

                                <div className="space-y-3">
                                    <div className="flex items-start gap-2.5">
                                        <img
                                            src="/images/iconos/icon1.png"
                                            alt=""
                                            className="w-7 min-[390px]:w-7.5 h-7 min-[390px]:h-7.5 object-contain mt-px shrink-0"
                                        />

                                        <div className="min-w-0">
                                            <p className="text-[12px] min-[390px]:text-[12.5px] font-bold text-black leading-tight">
                                                Car Wash Service
                                            </p>
                                            <p className="text-[10px] min-[390px]:text-[10.5px] text-[#555] leading-3.5">
                                                Servicio de lavado profesional
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-2.5 text-[11px] min-[390px]:text-[11.5px] text-black">
                                        <img
                                            src="/images/iconos/calendar-purple.webp"
                                            alt=""
                                            className="w-7 min-[390px]:w-7.5 h-7 min-[390px]:h-7.5 object-contain shrink-0"
                                        />

                                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 leading-3.5 pt-0.75">
                                            <span className="whitespace-nowrap">{new Date(booking.appointment_date).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                                            <span className="text-[7px] leading-none">●</span>
                                            <span className="whitespace-nowrap">{convertTo12HourFormat(booking.appointment_time)}</span>
                                        </div>
                                    </div>

                                    <div className="h-px bg-[#D9D9D9]" />

                                    <div className="flex items-center gap-2.5 text-[11px] min-[390px]:text-[11.5px] text-black">
                                        <div className="w-8.5 h-8.5 flex items-center justify-center shrink-0 overflow-visible">
                                            <img
                                                src="/images/iconos/Toyota.webp"
                                                alt=""
                                                className="w-8.5 h-8.5 object-contain scale-125"
                                            />
                                        </div>

                                        <span className="leading-3.5 wrap-break-words">
                                            {booking.vehicle_type} • {booking.license_plate}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-[15px] border border-[#D7C8FF] bg-white shadow-[0_4px_8px_rgba(0,0,0,0.22)] px-5 py-4 mb-5">
                        <h3 className="text-[14px] font-extrabold text-black mb-4">
                            Detalles del servicio
                        </h3>

                        <div className="space-y-3.5">
                            <div className="flex items-start gap-4">
                                <div className="flex items-start gap-3 min-w-0">
                                    <div className="w-6.5 h-6.5 flex items-center justify-center shrink-0 mt-0.5">
                                        <img
                                            src="/images/iconos/car-purple.png"
                                            alt=""
                                            className="w-6 h-6 object-contain"
                                        />
                                    </div>

                                    <div className="flex-1">
                                        <span className="text-[11.5px] text-black leading-tight block">
                                            Tipo de servicio
                                        </span>
                                        <span className="text-[11.5px] font-medium text-black whitespace-pre-wrap break-words">
                                            {booking.service?.description || 'Servicio'}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-3 min-w-0">
                                    <div className="w-6.5 h-6.5 flex items-center justify-center shrink-0">
                                        <img
                                            src="/images/iconos/duracion .png"
                                            alt=""
                                            className="w-6 h-6 object-contain"
                                        />
                                    </div>

                                    <span className="text-[11.5px] text-black leading-tight truncate">
                                        Duración
                                    </span>
                                </div>

                                <span className="text-[11.5px] font-medium text-right leading-tight shrink-0 text-black">
                                    {`${booking.service?.estimated_duration_minutes || 0} min`}
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-3 min-w-0">
                                    <div className="w-6.5 h-6.5 flex items-center justify-center shrink-0">
                                        <img
                                            src="/images/iconos/dinero.webp"
                                            alt=""
                                            className="w-6 h-6 object-contain"
                                        />
                                    </div>

                                    <span className="text-[11.5px] text-black leading-tight truncate">
                                        Precio
                                    </span>
                                </div>

                                <span className="text-[11.5px] font-medium text-right leading-tight shrink-0 text-black">
                                    ${(booking.service?.price || booking.service_price || 0).toLocaleString()}
                                </span>
                            </div>
                        </div>

                        <div className="h-px bg-[#D9D9D9] my-4" />

                        <div className="flex items-center justify-between">
                            <p className="text-[14px] font-extrabold text-black">
                                Total pagado
                            </p>

                            <p className="text-[14px] font-extrabold" style={{ color: purple }}>
                                ${(booking.service?.price || booking.service_price || 0).toLocaleString()}
                            </p>
                        </div>
                    </div>

                    <div className="rounded-[15px] border border-[#D7C8FF] bg-white shadow-[0_4px_8px_rgba(0,0,0,0.22)] px-5 py-4 mb-5">
                        <h3 className="text-[14px] font-extrabold text-black mb-4">
                            Pago
                        </h3>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-3 min-w-0">
                                    <div className="w-7.5 h-7.5 flex items-center justify-center shrink-0">
                                        <img
                                            src={`/images/iconos/${booking.payment_method === 'card' ? 'visa' : booking.payment_method === 'nequi' ? 'NEQUI' : booking.payment_method === 'bank_transfer' ? 'pse' : 'dinero'}.png`}
                                            alt=""
                                            className="w-7 h-7 object-contain"
                                        />
                                    </div>

                                    <span className="text-[11.5px] text-black leading-tight">
                                        Método de pago
                                    </span>
                                </div>

                                <span className="text-[11.5px] text-black">
                                    {booking.payment_method === 'card' ? 'Tarjeta' : booking.payment_method === 'nequi' ? 'Nequi' : booking.payment_method === 'bank_transfer' ? 'Transferencia' : 'Efectivo'}
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-3 min-w-0">
                                    <div className="w-7.5 h-7.5 flex items-center justify-center shrink-0">
                                        <img
                                            src="/images/iconos/factura.png"
                                            alt=""
                                            className="w-7 h-7 object-contain"
                                        />
                                    </div>

                                    <span className="text-[11.5px] text-black leading-tight">
                                        ID de reserva
                                    </span>
                                </div>

                                <span className="text-[11.5px] text-black text-right shrink-0">
                                    BK-{booking.id}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-[15px] border border-[#D7C8FF] bg-white shadow-[0_4px_8px_rgba(0,0,0,0.22)] px-3 py-4 mb-7">
                        <h3 className="text-[13px] font-extrabold text-black mb-4">
                            Acciones
                        </h3>

                        <div className="grid grid-cols-4 gap-2.5">
                            {[
                                {
                                    icon: 'duracion .png',
                                    label: 'Repetir servicio',
                                    route: '/booking',
                                },
                                {
                                    icon: 'calendar-purple.webp',
                                    label: 'Reservar de nuevo',
                                    route: '/mapa',
                                },
                                {
                                    icon: 'Download.png',
                                    label: 'Descargar factura',
                                    route: '/bill',
                                },
                                {
                                    icon: 'chat-purple.webp',
                                    label: 'Contactar soporte',
                                    route: '/',
                                },
                            ].map((item) => (
                                <button
                                    key={item.label}
                                    onClick={() => navigate(item.route)}
                                    className="min-h-16.5 rounded-[9px] border border-[#D7C8FF] bg-white shadow-[0_4px_6px_rgba(0,0,0,0.22)] flex flex-col items-center justify-center gap-2 px-1.5 active:scale-[0.97] transition"
                                >
                                    <img
                                        src={`/images/iconos/${item.icon}`}
                                        alt={item.label}
                                        className="w-6 h-6 object-contain"
                                    />

                                    <span className="text-[8.5px] font-semibold text-black leading-tight text-center">
                                        {item.label}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-[15px] border border-[#D7C8FF] bg-[#F5F0FF] shadow-[0_4px_8px_rgba(0,0,0,0.22)] px-5 py-4">
                        <div className="flex items-center justify-between gap-4">
                            <div>
                                <h3 className="text-[14px] font-extrabold" style={{ color: purple }}>
                                    ¿Como fue tu experiencia?
                                </h3>

                                <p className="text-[11px] text-black mt-1">
                                    Tu opinion nos ayuda a mejorar
                                </p>

                                {rating > 0 && (
                                    <p className="text-[10px] font-semibold mt-2" style={{ color: purple }}>
                                        Calificación: {rating} de 5
                                    </p>
                                )}
                            </div>

                            <div className="text-right shrink-0">
                                <div className="flex justify-end gap-1.5 mb-2">
                                    {[1, 2, 3, 4, 5].map((i) => (
                                        <button
                                            key={i}
                                            type="button"
                                            onClick={() => setRating(i)}
                                            className="active:scale-90 transition"
                                        >
                                            <img
                                                src={
                                                    i <= rating
                                                        ? '/images/iconos/start.webp'
                                                        : '/images/iconos/grey.webp'
                                                }
                                                alt={`Calificar ${i}`}
                                                className="w-4.5 h-4.5 object-contain"
                                            />
                                        </button>
                                    ))}
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        if (rating === 0) {
                                            alert('Selecciona una calificación');
                                            return;
                                        }

                                        alert(`Gracias por calificar con ${rating} estrellas`);
                                    }}
                                    className="flex items-center gap-1 text-[10px] font-semibold text-black"
                                >
                                    Calificar servicio
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <BottomNavigation activeTab={activeTab} onTabChange={handleTabChange} />
            </div>
        </div>
    );
}

export default DetailsHistory;