/** What a picture is: exactly one of these is in its tags. */
export const SHOT_TYPES = ['Packshot', 'Still life', 'Model', 'Texture', 'Store & event', 'Graphic'] as const;

/** What a film is: exactly one of these is in its tags. */
export const FILM_TYPES = ['Campaign film', 'Product film', 'Tutorial', 'Behind the scenes', 'Interview & talk', 'Show & event'] as const;

/** A real photograph taken in a real place, as opposed to a studio set or a render. */
export const IRL = 'IRL photography';
