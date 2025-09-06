import { Spinner } from '@/components/ui/shadcn-io/spinner';

export default function LoadingSpinner() {
    return (
        <div className='flex w-full h-screen items-center justify-center'>
            <Spinner size={64} variant='circle' className='text-primary' />
        </div>
    );
}
