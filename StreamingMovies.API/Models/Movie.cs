using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace StreamingMovies.API.Models
{
    [Table("Peliculas")]
    public class Movie
    {
        [Key]
        [Column("PeliculaId")]
        public int Id { get; set; }
        
        [Required]
        [MaxLength(200)]
        public string Titulo { get; set; } = string.Empty;
        
        public string? Sinopsis { get; set; }
        
        [Column("FechaEstreno")]
        public DateTime? ReleaseDate { get; set; }
        
        [Column("Duracion")]
        public short DurationMinutes { get; set; }
        
        [Column("Poster")]
        public string? PosterPath { get; set; }
    }
}
