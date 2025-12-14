using System.ComponentModel.DataAnnotations;

namespace BasicApplication.Model
{
    public class EmployeeData 
    {
        [Key]
        public int Id { get; set; }

        [MaxLength(100)]
        public string? FirstName { get; set; }

        [MaxLength(100)]
        public string? LastName { get; set; }

       
        public string? Gender { get; set; }

        [MaxLength(100)]
        public string? Email { get; set; }

        
        public string? Mobile { get; set; }
    }
}
