import { useForm } from "react-hook-form";

export function About() {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm({
        defaultValues: {
            priority: "normal",
            subscribe: false,
            gender: "other"
        }
    });

    const onSubmit = (data) => {
        console.log("Дані форми About:", data);
        alert("Форму відправлено! Перевір консоль.");
    };

    const userName = watch("fullName");

    return (
        <div>
            <h2>Про нас / Реєстрація</h2>

            {userName && <p>Привіт, <b>{userName}</b>! 👋</p>}

            <form onSubmit={handleSubmit(onSubmit)} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>

                {/* 1. Текстове поле з валідацією */}
                <div>
                    <label>Повне ім'я:</label>
                    <input
                        {...register("fullName", {
                            required: "Це поле обов'язкове",
                            minLength: { value: 3, message: "Занадто коротке ім'я" }
                        })}
                        placeholder="Іван Іванов"
                    />
                    {errors.fullName && <span style={{ color: "red", display: "block" }}>{errors.fullName.message}</span>}
                </div>

                {/* 2. Поле Email */}
                <div>
                    <label>Email:</label>
                    <input
                        type="email"
                        {...register("email", {
                            required: "Вкажіть email",
                            pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: "Невірний формат email"
                            }
                        })}
                        placeholder="example@mail.com"
                    />
                    {errors.email && <span style={{ color: "red", display: "block" }}>{errors.email.message}</span>}
                </div>

                <div style={{ border: "1px solid #ccc", padding: "10px", borderRadius: "5px" }}>
                    <label style={{ display: "block", marginBottom: "5px" }}>Стать:</label>

                    <div style={{ display: "flex", gap: "15px" }}>
                        <label style={{ cursor: "pointer" }}>
                            <input
                                {...register("gender")}
                                type="radio"
                                value="male"
                            />
                            Чоловіча
                        </label>

                        <label style={{ cursor: "pointer" }}>
                            <input
                                {...register("gender")}
                                type="radio"
                                value="female"
                            />
                            Жіноча
                        </label>

                        <label style={{ cursor: "pointer" }}>
                            <input
                                {...register("gender")}
                                type="radio"
                                value="other"
                            />
                            Інша
                        </label>
                    </div>
                </div>

                {/* 3. Випадаючий список (Select) */}
                <div>
                    <label>Пріоритет звернення:</label>
                    <select {...register("priority")}>
                        <option value="low">Низький</option>
                        <option value="normal">Звичайний</option>
                        <option value="high">Терміновий 🔥</option>
                    </select>
                </div>

                {/* 4. Чекбокс */}
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <input type="checkbox" id="sub" {...register("subscribe")} />
                    <label htmlFor="sub">Підписатися на новини</label>
                </div>

                <button type="submit" style={{ padding: "10px", cursor: "pointer" }}>
                    Надіслати дані
                </button>
            </form>
        </div>
    );
}