package fr.mohasni.macrofit.shared.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;
import java.time.Clock;
import java.time.LocalDate;
import java.time.ZoneId;

/**
 * « Aujourd'hui » est la date de Paris, pas la date UTC : sinon, entre minuit et 1 h (2 h l'été), le jour affiché
 * à l'écran serait refusé comme « futur ». L'horloge est injectée, donc figée dans les tests.
 */
public class WithinLastYearValidator implements ConstraintValidator<WithinLastYear, LocalDate> {

    public static final ZoneId PARIS = ZoneId.of("Europe/Paris");

    private final Clock clock;

    public WithinLastYearValidator(Clock clock) {
        this.clock = clock;
    }

    @Override
    public boolean isValid(LocalDate date, ConstraintValidatorContext context) {
        if (date == null) {
            return true; // @NotNull s'en charge
        }
        LocalDate today = LocalDate.now(clock.withZone(PARIS));
        String message;
        if (date.isAfter(today)) {
            message = WithinLastYear.FUTURE;
        } else if (date.isBefore(today.minusYears(1))) {
            message = WithinLastYear.TOO_OLD;
        } else {
            return true;
        }
        context.disableDefaultConstraintViolation();
        context.buildConstraintViolationWithTemplate(message).addConstraintViolation();
        return false;
    }
}
