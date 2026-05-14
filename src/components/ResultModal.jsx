import { useImperativeHandle, useRef } from 'react';
import { createPortal } from 'react-dom';
export default function ResultModal({ref, targetTime, remainingTime, onReset})
{
    const timeUp = remainingTime <= 0;
     const dialog = useRef();
     const formattedRemainingTime = (remainingTime /1000).toFixed(2);
     const score = Math.round((1 - remainingTime / (targetTime * 1000)) * 100);
    useImperativeHandle(ref, () =>{
        return{
        open()
        {
            dialog.current.showModal();
        }
    }
    })
    return createPortal( 
    <dialog className= "result-modal" ref = {dialog} onClose={onReset}>
        {timeUp && <h2>You lost!</h2>}
        {!timeUp && <h2>Your Score: {score}</h2>}
        <p>Target time was <strong>{targetTime} seconds.</strong></p>
        <p>You stopped the time at <strong> {formattedRemainingTime} seconds left.</strong></p>
       <form method="dialog" onSubmit={onReset}>
    <button>Close</button>
</form>
    </dialog>,
    document.getElementById('modal')
    );
}