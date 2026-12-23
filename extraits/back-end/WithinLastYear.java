package fr.mohasni.macrofit.shared.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;
import java.lang.annotation.Documented;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/** La date est entre il y a un an et aujourd'hui, bornes comprises. Utilisée pour les pesées et le journal. */
@Documented
@Constraint(validatedBy = WithinLastYearValidator.class)
@Target(ElementType.FIELD)
@Retention(RetentionPolicy.RUNTIME)
public @interface WithinLastYear {

    String FUTURE = "La date ne peut pas être dans le futur.";
    String TOO_OLD = "La date ne peut pas remonter à plus d'un an.";

    String message() default FUTURE;

    Class<?>[] groups() default {};

    Class<? extends Payload>[] payload() default {};
}
