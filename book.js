document.getElementById('search-input').addEventListener('input', function() {
    var searchTerm = this.value.toLowerCase();
    var books = document.querySelectorAll('.book');
    books.forEach(function(book) {
        var title = book.querySelector('.book-info h3').innerText.toLowerCase();
        if (title.includes(searchTerm)) {
            book.style.display = 'block';
        } else {
            book.style.display = 'none';
        }
    });
});

document.getElementById('category').addEventListener('change', function() {
    var selectedCategory = this.value;
    var fictionCategory = document.getElementById('fictionCategory');
    var nonFictionCategory = document.getElementById('nonFictionCategory');
    var biographyCategory = document.getElementById('biographyCategory');
    var poetryCategory = document.getElementById('poetryCategory');
    var harryPotterCategory= document.getElementById('harryPotterCategory');
   
    fictionCategory.style.display = 'none';
    nonFictionCategory.style.display = 'none';
    biographyCategory.style.display = 'none';
    poetryCategory.style.display = 'none';
    harryPotterCategory.style.display = 'none';

    if (selectedCategory === 'all') {
        fictionCategory.style.display = 'block';
        nonFictionCategory.style.display = 'block';
        biographyCategory.style.display = 'block';
        poetryCategory.style.display = 'block';
        harryPotterCategory.style.display="block";
    } else if (selectedCategory === 'fiction') {
        fictionCategory.style.display = 'block';
        
    } else if (selectedCategory === 'non-fiction') {
     nonFictionCategory.style.display = 'block';
        }
    else if (selectedCategory === 'biography') {
         biographyCategory.style.disfplay = 'block';
          }


        else if (selectedCategory === 'poetry') {
            poetryCategory.style.display = 'block';
        }

           else if (selectedCategory === 'harrypotter') {
            harryPotterCategory.style.display = 'block';}
        });