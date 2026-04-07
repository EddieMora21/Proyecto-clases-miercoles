using StreamingMovies.API.Data;
using StreamingMovies.API.Models;
using System.Globalization;

namespace StreamingMovies.API.Data.Seeding
{
    public static class DataSeeder
    {
        public static async Task SeedMoviesAsync(ApplicationDbContext context, string filePath)
        {
            if (context.Movies.Any()) return; // Solo cargar si está vacío

            if (!File.Exists(filePath)) return;

            var movies = new List<Movie>();
            var lines = await File.ReadAllLinesAsync(filePath);

            // Saltar cabecera: Titulo	Sinopsis	FechaEstreno	Duracion	PosterPath
            for (int i = 1; i < lines.Length; i++)
            {
                var line = lines[i];
                if (string.IsNullOrWhiteSpace(line)) continue;

                var columns = line.Split('\t');
                if (columns.Length < 5) continue;

                try
                {
                    var movie = new Movie
                    {
                        Titulo = columns[0].Trim(),
                        Sinopsis = columns[1].Trim(),
                        ReleaseDate = DateTime.TryParse(columns[2], out var date) ? date : DateTime.MinValue,
                        DurationMinutes = (short)Math.Round(double.TryParse(columns[3], NumberStyles.Any, CultureInfo.InvariantCulture, out var dur) ? dur : 0),
                        PosterPath = columns[4].Trim()
                    };

                    movies.Add(movie);
                }
                catch { /* Ignorar líneas con errores de formato */ }

                // Cargar un máximo de 500 para el demo inicial
                if (movies.Count >= 500) break;
            }

            if (movies.Any())
            {
                await context.Movies.AddRangeAsync(movies);
                await context.SaveChangesAsync();
            }
        }
    }
}
