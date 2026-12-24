import React from 'react'
import { AffairType } from '../../HW2'
import s from './Affair.module.css'
import s2 from '../Affairs.module.css'

type AffairPropsType = {
    // key не нужно типизировать
    affair: AffairType
    deleteAffairCallback: (id: number) => void
}

function Affair(props: AffairPropsType) {
    const deleteCallback = () => {
        /* Передаём ID задачи в функцию из HW2, чтобы удалить нужную карточку */
        props.deleteAffairCallback(props.affair._id)
    }

    /* Выбираем цвет карточки по приоритету задачи из props */
    const affairClass = s.affair + ' ' + s2[props.affair.priority]

    return (
        <div
            id={'hw2-affair-' + props.affair._id}
            className={affairClass}
        >
            <div id={'hw2-name-' + props.affair._id} className={s.name}>
                {/*создаёт студент*/}
                {props.affair.name}
                {/**/}
            </div>
            <div id={'hw2-priority-' + props.affair._id} hidden>
                {props.affair.priority}
            </div>

            <button
                id={'hw2-button-delete-' + props.affair._id}
                className={s.closeButton}
                type="button"
                onClick={deleteCallback}
                aria-label={`Delete ${props.affair.name}`}
            >
                {/*текст кнопки могут изменить студенты*/}
                ×
                {/**/}
            </button>
        </div>
    )
}

export default Affair
